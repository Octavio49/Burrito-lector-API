import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsString, Max, MaxLength, Min } from "class-validator";

export class CreateReviewDto {

    @ApiProperty({ example: "Great book!", description: "Review's content", maxLength: 1000 })
    @IsNotEmpty()
    @IsString()
    @MaxLength(1000)
    content!: string;

    @ApiProperty({ example: 5, description: "Review's rating", minLength: 0, maxLength: 5 })
    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    @Max(5)
    rating!: number;

    @ApiProperty({ example: 1, description: "Book's ID" })
    @IsNumber()
    bookId!: number;
}
