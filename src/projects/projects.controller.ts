import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentProject } from './decorators/get-project.decorator.js';
import { GetUser } from '../auth/decorators/get-user.decorator.js';
import { IsAuthenticated } from '../auth/decorators/auth.decorator.js';
import { IsProjectOwner } from './decorators/project-owner.decorator.js';
import { Project } from './entities/project.entity.js';
import { ProjectsService } from './projects.service.js';
import { QueryProjectDto, UpdateProjectDto, CreateProjectDto } from './dto/index.js';
import { User } from '../auth/entities/user.entity.js';
import { CreateTaskDto } from '../tasks/dto/create-task.dto.js';
import { ProjectResponse } from './docs/index.js';
import { TasksByStatusResponse } from '../tasks/docs/index.js';
import { ApiBadRequest, ApiPaginatedResponse, ApiTextResponse, UpdateResultResponse } from '../common/docs/index.js';

@ApiTags('Projects')
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) { }

  @Post()
  @IsAuthenticated()
  @ApiOperation({ summary: 'Crear proyecto', description: 'El usuario autenticado queda como dueño.' })
  @ApiCreatedResponse({ type: ProjectResponse })
  @ApiBadRequest()
  create(@Body() createProjectDto: CreateProjectDto, @GetUser() user: User) {
    return this.projectsService.create(createProjectDto, user);
  }

  @Get()
  @IsAuthenticated()
  @ApiOperation({ summary: 'Listar proyectos del usuario (paginado)' })
  @ApiPaginatedResponse(ProjectResponse)
  @ApiBadRequest('Query inválido')
  findAll(@Query() queryProjectDto: QueryProjectDto, @GetUser() user: User) {
    return this.projectsService.findAll(queryProjectDto, user);
  }

  @Get(':id')
  @IsProjectOwner()
  @ApiOperation({ summary: 'Obtener proyecto' })
  @ApiOkResponse({ type: ProjectResponse })
  findOne(@CurrentProject() project: Project) {
    return project;
  }

  @Patch(':id')
  @IsProjectOwner()
  @ApiOperation({ summary: 'Actualizar proyecto', description: 'Devuelve el UpdateResult de TypeORM.' })
  @ApiOkResponse({ type: UpdateResultResponse })
  update(@Param('id') id: string, @Body() updateProjectDto: UpdateProjectDto) {
    return this.projectsService.update(id, updateProjectDto);
  }

  @Delete(':id')
  @IsProjectOwner()
  @ApiOperation({ summary: 'Eliminar proyecto' })
  @ApiTextResponse(200, 'Proyecto Eliminado Correctamente')
  remove(@Param('id') id: string) {
    return this.projectsService.remove(id);
  }

  @Post('/addTask/:id')
  @IsProjectOwner()
  @ApiOperation({ summary: 'Agregar tarea al proyecto', description: 'Devuelve el mismo body enviado.' })
  @ApiCreatedResponse({ type: CreateTaskDto })
  addTaskToProject(@Body() createTaskDto: CreateTaskDto, @CurrentProject() project: Project, @GetUser() user: User) {
    return this.projectsService.addTaskToProject(createTaskDto, project);
  }

  @Get('/getTasks/:id')
  @IsProjectOwner()
  @ApiOperation({
    summary: 'Listar tareas del proyecto agrupadas por estado',
    description: 'Devuelve un objeto con las llaves pending, in_progress y finished. Cada llave contiene un arreglo (vacío si no hay tareas) con las tareas del proyecto en ese estado.',
  })
  @ApiOkResponse({ type: TasksByStatusResponse })
  getProjectTasks(@CurrentProject() project: Project){
    return this.projectsService.getProjectTasks(project);
  }
}
