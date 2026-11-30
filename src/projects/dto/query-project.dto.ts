import { IsOptional } from "class-validator";
import { PaginationDto } from "../../common/dto/pagination.dto.js";

export class QueryProjectDto extends PaginationDto {
    @IsOptional()
    name: string;
}