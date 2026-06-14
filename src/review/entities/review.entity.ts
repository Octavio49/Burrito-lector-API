import { ApiProperty } from "@nestjs/swagger";
import { Book } from "src/book/entities/book.entity";
import { User } from "src/user/entities/user.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Review {

    @ApiProperty({ example: 1, description: "Review's ID" })
    @PrimaryGeneratedColumn()
    id!: number;

    @ApiProperty({ example: "Great book!", description: "Review's content" })
    @Column({ type: 'text' })
    content!: string;

    @ApiProperty({ example: 5, description: "Review's rating" })
    @Column()
    rating!: number;

    @ManyToOne(() => User, user => user.reviews)
    user!: User;

    @ManyToOne(() => Book, book => book.reviews)
    book!: Book;
}
