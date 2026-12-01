import { ApiProperty } from '@nestjs/swagger';
import { TaskPriority, TaskStatus } from '../entities/task.entity.js';

export class TaskResponse {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty({ maxLength: 120, example: 'Diseñar el modelo de datos' })
  title: string;

  @ApiProperty({ example: 'Definir entidades y relaciones' })
  description: string;

  @ApiProperty({ enum: TaskPriority, enumName: 'TaskPriority', example: TaskPriority.LOW })
  priority: TaskPriority;

  @ApiProperty({ enum: TaskStatus, enumName: 'TaskStatus', example: TaskStatus.PENDING })
  status: TaskStatus;

  @ApiProperty({ format: 'date-time' })
  createdAt: Date;

  @ApiProperty({ format: 'date-time' })
  updatedAt: Date;
}
