import { ApiProperty } from "@nestjs/swagger";
import { IsEmail } from "class-validator";

export class NewPasswordTokenDto {
    @ApiProperty({ format: 'email', example: 'correo@correo.com' })
    @IsEmail()
    email: string;
}
