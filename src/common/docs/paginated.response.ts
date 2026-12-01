import { ApiProperty } from '@nestjs/swagger';

export class PaginatedMetaResponse {
  @ApiProperty({ example: 25 })
  total: number;

  @ApiProperty({ example: 3 })
  lastPage: number;

  @ApiProperty({ example: 1 })
  currentPage: number;
}
