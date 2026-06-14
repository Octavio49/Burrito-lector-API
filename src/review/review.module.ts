import { Module } from '@nestjs/common';
import { ReviewController } from './review.controller';
import { User } from 'src/user/entities/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Review } from './entities/review.entity';
import { Book } from 'src/book/entities/book.entity';
import { ReviewService } from './review.service';

@Module({
  imports: [TypeOrmModule.forFeature([Review, Book, User])],
  controllers: [ReviewController],
  providers: [ReviewService],
})
export class ReviewModule {}
