import { ApiBadRequest, ApiNotFound, ApiTextResponse, UpdateResultResponse } from '../common/docs/index.js';
import { ApiOkResponse, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { Controller, Get, Body, Patch, Param, Delete, ParseUUIDPipe, Post } from '@nestjs/common';
import { GetUser } from '../auth/decorators/get-user.decorator.js';
import { IsAuthenticated } from '../auth/decorators/auth.decorator.js';
import { TaskResponse } from './docs/index.js';
import { CommentResponse } from '../comments/docs/index.js';
import { TasksService } from './tasks.service.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto.js';
import { User } from '../auth/entities/index.js';

@ApiTags('Tasks')
@ApiParam({ name: 'id', format: 'uuid', description: 'ID de la tarea' })
@ApiNotFound('La tarea no existe')
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) { }

  @Get('/:id')
  @IsAuthenticated()
  @ApiOperation({ summary: 'Obtener tarea' })
  @ApiOkResponse({ type: TaskResponse })
  @ApiBadRequest('ID no es un UUID válido')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.tasksService.findOne(id);
  }

  @Patch(':id')
  @IsAuthenticated()
  @ApiOperation({ summary: 'Actualizar tarea', description: 'Devuelve el UpdateResult de TypeORM.' })
  @ApiOkResponse({ type: UpdateResultResponse })
  @ApiBadRequest('ID no es un UUID válido o body inválido')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateTaskDto: UpdateTaskDto) {
    return this.tasksService.update(id, updateTaskDto);
  }

  @Delete(':id')
  @IsAuthenticated()
  @ApiOperation({ summary: 'Eliminar tarea' })
  @ApiTextResponse(200, 'Tarea Eliminada Correctamente')
  @ApiBadRequest('ID no es un UUID válido')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.tasksService.remove(id);
  }

  @Post('/changeStatus/:id')
  @IsAuthenticated()
  @ApiOperation({ summary: 'Cambiar estado de la tarea' })
  @ApiTextResponse(201, 'Tarea Actualizada Correctamente')
  @ApiBadRequest('ID no es un UUID válido o status inválido')
  updateTaskStatus(@Param('id', ParseUUIDPipe) id: string, @Body() updateTaskStatusDto: UpdateTaskStatusDto) {
    return this.tasksService.updateTaskStatus(id, updateTaskStatusDto);
  }

  @Get('/getTaskComments/:id')
  @IsAuthenticated()
  @ApiOperation({ summary: 'Listar comentarios de la tarea' })
  @ApiOkResponse({ type: CommentResponse, isArray: true })
  @ApiBadRequest('ID no es un UUID válido')
  getTaskComments(@Param('id', ParseUUIDPipe) id: string, @GetUser() user: User) {
    return this.tasksService.getTaskComments(id, user);
  }
}
