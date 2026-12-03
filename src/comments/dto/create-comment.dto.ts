import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsUUID } from "class-validator";

export class CreateCommentDto {
    @ApiProperty({ example: 'Revisar las relaciones antes de continuar' })
    @IsString()
    comment: string;

    @ApiProperty({ format: 'uuid', description: 'ID de la tarea a comentar' })
    @IsUUID()
    taskId: string;
}
