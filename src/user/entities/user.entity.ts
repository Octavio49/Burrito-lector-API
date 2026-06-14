import { ApiProperty } from "@nestjs/swagger";
import { Exclude } from "class-transformer";
import { Role } from "src/enum/role";
import { Review } from "src/review/entities/review.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {

    @ApiProperty({ example: 3, description:"User's ID" })
    @PrimaryGeneratedColumn()
    id!: number;

    @ApiProperty({ example: "Octavio De Avila", description: "User's name" })
    @Column()
    name!: string;
    
    @ApiProperty({ example: "octavio.dea@example.com", description: "User's email" })
    @Column({ unique: true })
    email!: string;

    @Exclude() // Evita que la contraseña se incluya en las respuestas JSON
    @ApiProperty({ example: "hashed_password", description: "User's password" })
    @Column()
    password!: string;  

    @ApiProperty({ enum: Role, example: Role.USER, description: "User's role" })
    @Column({type: 'enum', enum: Role, default: Role.USER})
    role!: Role;

    @OneToMany(() => Review, review => review.user)
    reviews!: Review[];
}
