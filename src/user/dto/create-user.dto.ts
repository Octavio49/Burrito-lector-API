import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsEmail, MinLength, MaxLength } from 'class-validator';
    
export class CreateUserDto {
 
    @ApiProperty({ example: "Octavio De Avila", description: "User's name" })
    @IsNotEmpty()
    @IsString()
    name!: string;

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
