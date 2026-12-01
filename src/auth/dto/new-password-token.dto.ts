import { IsEmail } from "class-validator";

export class NewPasswordTokenDto {
    @IsEmail()
    email: string;
}