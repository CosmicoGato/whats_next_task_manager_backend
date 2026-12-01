import { ApiProperty } from '@nestjs/swagger';
import { UserResponse } from '../../auth/docs/index.js';

export class ProjectResponse {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty({ example: 'Proyecto de ejemplo' })
  name: string;

  @ApiProperty({ example: 'Descripción del proyecto' })
  description: string;

  @ApiProperty({ format: 'date-time' })
  createdAt: Date;

  @ApiProperty({ format: 'date-time' })
  updatedAt: Date;

  @ApiProperty({ type: () => UserResponse })
  owner: UserResponse;
}
