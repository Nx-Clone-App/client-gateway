import { IsEmail, IsString } from "class-validator";

export class ReactivateUserDto {
    @IsString()
    @IsEmail()
    email: string;

    @IsString()
    password: string;
}