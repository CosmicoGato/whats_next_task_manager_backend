import { ApiProperty } from '@nestjs/swagger';

export class UpdateResultResponse {
  @ApiProperty({ type: 'array', items: { type: 'object' }, example: [] })
  generatedMaps: object[];

  @ApiProperty({ example: [] })
  raw: unknown;

  @ApiProperty({ example: 1 })
  affected: number;
}
