import { ApiProperty } from '@nestjs/swagger';
import { TaskResponse } from './task.response.js';

export class ProjectTaskResponse extends TaskResponse {
  @ApiProperty({ format: 'uuid', description: 'ID del proyecto al que pertenece la tarea' })
  project_id: string;
}

export class TasksByStatusResponse {
  @ApiProperty({ type: () => ProjectTaskResponse, isArray: true, description: 'Tareas con estado pending' })
  pending: ProjectTaskResponse[];

  @ApiProperty({ type: () => ProjectTaskResponse, isArray: true, description: 'Tareas con estado in_progress' })
  in_progress: ProjectTaskResponse[];

  @ApiProperty({ type: () => ProjectTaskResponse, isArray: true, description: 'Tareas con estado finished' })
  finished: ProjectTaskResponse[];
}
