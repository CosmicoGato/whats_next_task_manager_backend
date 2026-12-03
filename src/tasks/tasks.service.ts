import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from './entities/task.entity.js';
import { Repository } from 'typeorm';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto.js';
import { User } from '../auth/entities/index.js';
import { Comment } from '../comments/entities/comment.entity.js';
import { CommentResource } from '../comments/resources/comment.resource.js';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,

    @InjectRepository(Comment)
    private readonly commentRepository: Repository<Comment>,

  ) { }

  async findOne(id: string) {
    const task = await this.taskRepository.findOne({ where: { id } });
    if (!task) throw new NotFoundException(`La tarea con ID ${id} no existe`);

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

  async updateTaskStatus(id: string, updateTaskStatusDto: UpdateTaskStatusDto) {
    await this.findOne(id);
    await this.taskRepository.update(id, { status: updateTaskStatusDto.status });
    return "Tarea Actualizada Correctamente";
  }

  async getTaskComments(id: string, user: User) {
    await this.findOne(id);
    const comments = await this.commentRepository.find({
      where: { task: { id } }
    });

    return CommentResource.collection(comments);;
  }
}
