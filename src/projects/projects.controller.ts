import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { CurrentProject } from './decorators/get-project.decorator.js';
import { GetUser } from '../auth/decorators/get-user.decorator.js';
import { IsAuthenticated } from '../auth/decorators/auth.decorator.js';
import { IsProjectOwner } from './decorators/project-owner.decorator.js';
import { Project } from './entities/project.entity.js';
import { ProjectsService } from './projects.service.js';
import { QueryProjectDto, UpdateProjectDto, CreateProjectDto } from './dto/index.js';
import { User } from '../auth/entities/user.entity.js';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) { }

  @Post()
  @IsAuthenticated()
  create(@Body() createProjectDto: CreateProjectDto, @GetUser() user: User) {
    return this.projectsService.create(createProjectDto, user);
  }

  @Get()
  @IsAuthenticated()
  findAll(@Query() queryProjectDto: QueryProjectDto, @GetUser() user: User) {
    return this.projectsService.findAll(queryProjectDto, user);
  }
  
  @Get(':id')
  @IsProjectOwner()
  findOne(@CurrentProject() project: Project) {
    return project;
  }

  @Patch(':id')
  @IsAuthenticated()
  update(@Param('id') id: string, @Body() updateProjectDto: UpdateProjectDto, @GetUser() user: User) {
    return this.projectsService.update(id, updateProjectDto, user);
  }
  
  @Delete(':id')
  @IsAuthenticated()
  remove(@Param('id') id: string, @GetUser() user: User) {
    return this.projectsService.remove(id, user);
  }
}
