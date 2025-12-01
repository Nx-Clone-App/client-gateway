import { Type } from "class-transformer";
import { IsEmail, IsInt, IsString, Max, MaxLength, Min, MinLength } from "class-validator";

export class CreateUserDto {
    @IsString()
    @MinLength(5)
    @MaxLength(24)
    name: string;

    @IsString()
    @IsEmail()
    email: string;

    @IsString()
    @MinLength(4)
    password: string;

    @IsInt()
    @Min(1000000)
    @Max(99999999)
    @Type(() => Number)
    dni: number;

    @IsInt()
    @Type(() => Number)
    age: number;
}
