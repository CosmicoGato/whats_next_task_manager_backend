import { ApiProperty } from "@nestjs/swagger";
import { IsEnum } from "class-validator";
import { TaskStatus } from "../entities/task.entity.js";

export class UpdateTaskStatusDto {
    @ApiProperty({ enum: TaskStatus, enumName: 'TaskStatus', example: TaskStatus.IN_PROGRESS })
    @IsEnum(TaskStatus)
    status: TaskStatus;
}
