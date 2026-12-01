import { IsString, MaxLength, MinLength } from "class-validator";

export class ConfirmUserDto {
    @IsString()
    @MinLength(1)
    @MaxLength(6)
    token: string;
}