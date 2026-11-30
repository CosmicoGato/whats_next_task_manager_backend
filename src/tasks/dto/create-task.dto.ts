import { IsEnum, IsOptional, IsString, MaxLength } from "class-validator";
import { TaskPriority } from "../entities/task.entity.js";

export class CreateTaskDto {
    @IsString()
    @MaxLength(120)
    title: string;

    @IsString()
    description: string;

    @IsOptional()
    @IsEnum(TaskPriority)
    priority: TaskPriority;
}
