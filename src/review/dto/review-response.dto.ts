import { ApiProperty } from "@nestjs/swagger";

export class ReviewsResponseDto {

    @ApiProperty({ example: 1, description: "Review's ID" })
    id!: number;

    @ApiProperty({ example: "Great book!", description: "Review's content" })
    content!: string;   

    @ApiProperty({ example: 5, description: "Review's rating" })
    rating!: number;    

    @ApiProperty({ example: { id: 1, name: "Octavio" }, description: "Review's user" })
    user!: { id: number, name: string };

    @ApiProperty({ example: { id: 1, title: "El principito" }, description: "Review's book" })
    book!: { id: number, title: string };
}