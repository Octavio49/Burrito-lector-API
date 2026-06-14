import { ApiProperty } from "node_modules/@nestjs/swagger/dist/decorators/api-property.decorator";
import { Genre } from "src/enum/Genre";
import { Review } from "src/review/entities/review.entity";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Book {

    @ApiProperty({ example: 1, description: "Book's ID" })
    @PrimaryGeneratedColumn()
    id!: number;

    @ApiProperty({ example: "El principito", description: "Book's title" })
    @Column()
    title!: string; 

    @ApiProperty({ example: "SM Mexico", description: "Book's editorial" })
    @Column()
    editorial!: string;

    @ApiProperty({ example: "Antoine de Saint-Exupéry, Guillermo del Toro", description: "Book's authors" })
    @Column()
    authors!: string;

    @ApiProperty({ enum: Genre, example: Genre.TERROR, description: "Book's genre" })
    @Column({type: 'enum', enum: Genre})
    genre!: Genre;

    @ApiProperty({ example: "A novel set in the Roaring Twenties, exploring themes of wealth, love, and the American Dream.", description: "Book's synopsis" })
    @Column({ type: 'text' })
    synopsis!: string;

    @ApiProperty({ example: 'portadas/libro-1.jpg', description: "Book's cover image path", required: false })
    @Column({ nullable: true })
    portada!: string; // guarda algo como "portadas/libro-1.jpg"

    @OneToMany(() => Review, review => review.book)
    reviews!: Review[];
}
