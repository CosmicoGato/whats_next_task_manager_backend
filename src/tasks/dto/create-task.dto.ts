import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsEnum, IsOptional, IsString, MaxLength } from "class-validator";
import { TaskPriority } from "../entities/task.entity.js";

export class CreateTaskDto {
    @ApiProperty({ maxLength: 120, example: 'Diseñar el modelo de datos' })
    @IsString()
    @MaxLength(120)
    title: string;

    @ApiProperty({ example: 'Definir entidades y relaciones' })
    @IsString()
    description: string;

    @ApiPropertyOptional({ enum: TaskPriority, enumName: 'TaskPriority', default: TaskPriority.LOW })
    @IsOptional()
    @IsEnum(TaskPriority)
    priority: TaskPriority;
}
