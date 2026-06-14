import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class LoginUserDto {
    @ApiProperty({ example: "octavio.dea@example.com", description: "User's email", format: "email" })
    @IsNotEmpty()
    @IsEmail()
    email!: string;

    @ApiProperty({ example: "password123", description: "User's password", minLength: 8, maxLength: 20 })
    @IsNotEmpty()
    @IsString()
    @MinLength(8)
    @MaxLength(20)
    password!: string;
}