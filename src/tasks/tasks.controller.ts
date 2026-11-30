import { Controller, Get, Body, Patch, Param, Delete, ParseUUIDPipe, Post } from '@nestjs/common';
import { TasksService } from './tasks.service.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { IsAuthenticated } from '../auth/decorators/auth.decorator.js';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto.js';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) { }

  @Get('/:id')
  @IsAuthenticated()
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.tasksService.findOne(id);
  }
  
  @Patch(':id')
  @IsAuthenticated()
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateTaskDto: UpdateTaskDto) {
    return this.tasksService.update(id, updateTaskDto);
  }

  @Delete(':id')
  @IsAuthenticated()
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.tasksService.remove(id);
  }

  @Post('/changeStatus/:id')
  @IsAuthenticated()
  updateTaskStatus(@Param('id', ParseUUIDPipe) id: string, @Body() updateTaskStatusDto: UpdateTaskStatusDto){
    return this.tasksService.updateTaskStatus(id, updateTaskStatusDto);
  }
}
