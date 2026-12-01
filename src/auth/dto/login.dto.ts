import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString } from "class-validator";

export class LoginDto {
    @ApiProperty({ format: 'email', example: 'correo@correo.com' })
    @IsString()
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'Admin123' })
    @IsString()
    password: string;
}
