import { ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsOptional, IsPositive } from "class-validator";

export class PaginationDto {

    @ApiPropertyOptional({ minimum: 1, default: 1 })
    @IsPositive()
    @IsOptional()
    @Type(() => Number)
    page: number = 1;

    @ApiPropertyOptional({ minimum: 1, default: 10 })
    @IsPositive()
    @IsOptional()
    @Type(() => Number)
    limit: number = 10;
}
