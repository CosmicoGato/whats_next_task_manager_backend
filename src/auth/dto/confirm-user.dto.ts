import { ApiProperty } from "@nestjs/swagger";
import { IsString, MaxLength, MinLength } from "class-validator";

export class ConfirmUserDto {
    @ApiProperty({ minLength: 1, maxLength: 6, example: '123456' })
    @IsString()
    @MinLength(1)
    @MaxLength(6)
    token: string;
}
