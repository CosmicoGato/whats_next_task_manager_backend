import { ApiProperty } from '@nestjs/swagger';

export class CommentResponse {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty({ example: 'Revisar las relaciones antes de continuar' })
  comment: string;

  @ApiProperty({ example: 'Roberto Santizo', description: 'Nombre del autor del comentario' })
  createdBy: string;

  @ApiProperty({ format: 'date-time' })
  createdAt: Date;

  @ApiProperty({ format: 'date-time' })
  updatedAt: Date;
}
