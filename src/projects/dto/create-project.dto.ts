import { ApiProperty } from "@nestjs/swagger";
import { IsString, MinLength } from "class-validator";

export class CreateProjectDto {
    @ApiProperty({ example: 'Descripción del proyecto' })
    @IsString()
    description: string;

    @ApiProperty({ minLength: 10, example: 'Proyecto de ejemplo' })
    @IsString()
    @MinLength(10)
    name: string;
}
