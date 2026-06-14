import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Request, UseGuards } from "@nestjs/common";
import { ApiBadRequestResponse, ApiBearerAuth, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiTags, ApiUnauthorizedResponse } from "@nestjs/swagger";
import { ReviewService } from "./review.service";
import { CreateReviewDto } from "./dto/create-review.dto";
import { UpdateReviewDto } from "./dto/update-review.dto";
import { AuthGuard } from "src/auth/auth.guard";
import { RolesGuard } from "src/auth/roles.guard";
import { Roles } from "src/auth/roles.decorator";
import { Role } from "src/enum/role";
import { ReviewsResponseDto } from "./dto/review-response.dto";

@ApiTags('Review')
@ApiBearerAuth()
@UseGuards(AuthGuard, RolesGuard)
@Controller('review')
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @ApiOperation({ summary: 'Create a review', description: 'Requires USER role' })
  @ApiCreatedResponse({ type: ReviewsResponseDto, description: 'Review created successfully' })
  @ApiBadRequestResponse({ description: 'Missing fields, invalid rating (0-5), or content too long' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiForbiddenResponse({ description: 'Only users with USER role can create reviews' })
  @ApiNotFoundResponse({ description: 'User or book not found' })
  @Roles(Role.USER)
  @Post()
  create(@Body() createReviewDto: CreateReviewDto, @Request() req) {
    return this.reviewService.create(createReviewDto, req.user.id);
  }

  @ApiOperation({ summary: 'Get all reviews' })
  @ApiOkResponse({ type: [ReviewsResponseDto], description: 'List of all reviews' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @Get()
  findAll() {
    return this.reviewService.findAll();
  }

  // Endpoint para obtener afinidades
  @ApiOperation({ summary: 'Get affinity with other readers' })
  @ApiOkResponse({ description: 'List of readers with similar ratings' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @Get('affinity')
  getAffinity(@Request() req) {
  return this.reviewService.getAffinity(req.user.id);
  }

  @ApiOperation({ summary: 'Get a review by ID' })
  @ApiOkResponse({ type: ReviewsResponseDto, description: 'Review found' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiNotFoundResponse({ description: 'Review not found' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.reviewService.findOne(id);
  }

  @ApiOperation({ summary: 'Update a review', description: 'Only the owner or ADMIN can update' })
  @ApiOkResponse({ type: ReviewsResponseDto, description: 'Review updated successfully' })
  @ApiBadRequestResponse({ description: 'Missing fields, invalid rating (0-5), or content too long' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiNotFoundResponse({ description: 'Review not found' })
  @ApiForbiddenResponse({ description: 'You can only update your own reviews' })
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateReviewDto: UpdateReviewDto, @Request() req) {
    return this.reviewService.update(id, updateReviewDto, req.user.id, req.user.role);
  }

  @ApiOperation({ summary: 'Delete a review', description: 'Only the owner or ADMIN can delete' })
  @ApiOkResponse({ description: 'Review deleted successfully' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiNotFoundResponse({ description: 'Review not found' })
  @ApiForbiddenResponse({ description: 'You can only delete your own reviews' })
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Request() req) {
    return this.reviewService.remove(id, req.user.id, req.user.role);
  }

}