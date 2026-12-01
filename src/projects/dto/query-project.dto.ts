import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional } from "class-validator";
import { PaginationDto } from "../../common/dto/pagination.dto.js";

export class QueryProjectDto extends PaginationDto {
    @ApiPropertyOptional({ description: 'Aceptado por la validación, aún no se aplica como filtro' })
    @IsOptional()
    name: string;
}
