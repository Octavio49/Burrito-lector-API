import { ApiProperty } from "@nestjs/swagger";

export class DashboardResponseDto {
  @ApiProperty({ example: 300, description: 'Total books' })
  totalLibros!: number;

  @ApiProperty({ example: 150, description: 'Total readers' })
  totalLectores!: number;

  @ApiProperty({ example: 3.5, description: 'Average rating' })
  promedioRating!: number;
}