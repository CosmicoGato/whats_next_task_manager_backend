import { IsString, Min, MinLength } from "class-validator";

export class CreateProjectDto {
    @IsString()
    description: string;
    
    @IsString()
    @MinLength(10)
    name: string;
}
