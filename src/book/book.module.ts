import { Module } from '@nestjs/common';
import { BookService } from './book.service';
import { BookController } from './book.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Review } from 'src/review/entities/review.entity';
import { Book } from './entities/book.entity';
import { User } from 'src/user/entities/user.entity';
import { ReviewService } from 'src/review/review.service';

@Module({
  imports: [TypeOrmModule.forFeature([Review, Book, User])],
  controllers: [BookController],
  providers: [BookService],
})
export class BookModule {}
