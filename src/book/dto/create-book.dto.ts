import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";
import { Genre } from "src/enum/Genre";

export class CreateBookDto {

    @ApiProperty({ example: "El principito", description: "Book's title", maxLength: 50 })
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    title!: string;

    @ApiProperty({ example: "SM Mexico", description: "Book's editorial", maxLength: 50 })
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    editorial!: string;

    @ApiProperty({ example: "Antoine de Saint-Exupéry, Guillermo del Toro", description: "Book's authors", maxLength: 250 })
    @IsString()
    @IsNotEmpty()
    @MaxLength(250)
    authors!: string;

    @ApiProperty({ enum: Genre, example: Genre.TERROR, description: "Book's genre" })
    @IsEnum(Genre)
    @IsNotEmpty()
    genre!: Genre;

    @ApiProperty({ example: "A novel set in the Roaring Twenties, exploring themes of wealth, love, and the American Dream.", description: "Book's synopsis", maxLength: 5000 })
    @IsString()
    @IsNotEmpty()
    @MaxLength(5000)
    synopsis!: string;

    @IsOptional()
    @IsString()
    portada?: string;
}
