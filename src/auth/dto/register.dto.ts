import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, MaxLength, MinLength } from "class-validator";

export class RegisterDto {
    @ApiProperty({ minLength: 10, example: 'Administrator User' })
    @IsString()
    @MinLength(10)
    name: string;

    @ApiProperty({ format: 'email', example: 'correo@correo.com' })
    @IsString()
    @IsEmail()
    email: string;

    @ApiProperty({ minLength: 6, maxLength: 50, example: 'Admin123' })
    @IsString()
    @MinLength(6)
    @MaxLength(50)
    password: string;
}
