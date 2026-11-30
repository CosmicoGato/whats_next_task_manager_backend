import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from './entities/task.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>

  ) { }

  async findOne(id: string) {
    const task = await this.taskRepository.findOne({ where: { id } });
    if(!task) throw new NotFoundException(`La tarea con ID ${id} no existe`);
  
    return task;
  }

  async update(id: string, updateTaskDto: UpdateTaskDto) {
    await this.findOne(id);
    const task = await this.taskRepository.update(id, updateTaskDto);
    return task;
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.taskRepository.delete(id);
    
    return "Tarea Eliminada Correctamente";
  }
}
