import { ApiProperty } from '@nestjs/swagger';
import { Role } from 'src/enum/role';
    
export class UserResponseDto {
 
    @ApiProperty({ example: 3, description:"User's ID" })
    id!: number;

    @ApiProperty({ example: "Octavio De Avila", description: "User's name" })
    name!: string;

    @ApiProperty({ example: "octavio.dea@example.com", description: "User's email" })
    email!: string;

    @ApiProperty({ example: "USER", description: "User's role" })
    role!: Role;
}