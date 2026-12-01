import { IsEmail, IsString, MaxLength, MinLength } from "class-validator";

export class RecoverPasswordDto {
    @IsEmail()
    email: string;

    @IsString()
    @MinLength(1)
    @MaxLength(6)
    token: string;

    @IsString()
    password: string;
}