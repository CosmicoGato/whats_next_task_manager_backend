import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto.js';
import { UpdateCommentDto } from './dto/update-comment.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Comment } from './entities/comment.entity.js';
import { Repository } from 'typeorm';
import { Task } from '../tasks/entities/task.entity.js';
import { User } from '../auth/entities/index.js';
import { CommentResource } from './resources/comment.resource.js';

@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(Comment)
    private readonly commentRepository: Repository<Comment>,

    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,

  ) { }

  async create(createCommentDto: CreateCommentDto, user: User) {
    const { comment, taskId } = createCommentDto;
    const task = await this.taskRepository.findOneBy({ id: taskId });
    if (!task) throw new NotFoundException("La tarea no existe");

    const newComment = this.commentRepository.create({ comment, user, task });
    await this.commentRepository.save(newComment);
    return CommentResource.toJson(newComment);
  }

  async findOne(id: string) {
    const comment = await this.commentRepository.findOneBy({ id });
    if (!comment) throw new NotFoundException("El comentario no existe");
    return CommentResource.toJson(comment);
  }

  async update(id: string, updateCommentDto: UpdateCommentDto) {
    await this.findOne(id);
    await this.commentRepository.update(id, updateCommentDto);
    return 'Comentario actualizado correctamente';
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.commentRepository.delete(id);
    return "Comentario Eliminado Correctamente";
  }
}
