import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, MaxLength, MinLength } from "class-validator";

export class RecoverPasswordDto {
    @ApiProperty({ format: 'email', example: 'correo@correo.com' })
    @IsEmail()
    email: string;

    @ApiProperty({ minLength: 1, maxLength: 6, example: '123456' })
    @IsString()
    @MinLength(1)
    @MaxLength(6)
    token: string;

    @ApiProperty({ example: 'NuevaPassword123' })
    @IsString()
    password: string;
}
