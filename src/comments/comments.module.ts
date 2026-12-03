import { forwardRef, Module } from '@nestjs/common';
import { CommentsService } from './comments.service.js';
import { CommentsController } from './comments.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Comment } from './entities/comment.entity.js';
import { TasksModule } from '../tasks/tasks.module.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  controllers: [CommentsController],
  providers: [CommentsService],
  imports: [
    TypeOrmModule.forFeature([Comment]),
    forwardRef(() => TasksModule),
    AuthModule,
  ],
  exports: [TypeOrmModule, CommentsService]
})
export class CommentsModule { }
