import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { Review } from './entities/review.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { User } from 'src/user/entities/user.entity';
import { Book } from 'src/book/entities/book.entity';
import { Role } from 'src/enum/role';

@Injectable()
export class ReviewService {
  constructor(@InjectRepository(Review) private repoReview: Repository<Review>,
    @InjectRepository(User) private repoUser: Repository<User>,
    @InjectRepository(Book) private repoBook: Repository<Book>) {
  }

  async create(createReviewDto: CreateReviewDto, userId: number): Promise<Review | null> {
    const user = await this.repoUser.findOneBy({ id: userId });
    if (!user) throw new NotFoundException('User making request does not exist');

    const book = await this.repoBook.findOneBy({ id: createReviewDto.bookId });
    if (!book) throw new NotFoundException('Book not found');

    const review = this.repoReview.create({
      ...createReviewDto,
      user,
      book
    });
    await this.repoReview.save(review);
    return this.findOne(review.id);
  }

  async findAll(): Promise<Review[]> {
    return this.repoReview.find({
      relations: { 'user': true, 'book': true },
      select: {
        id: true,
        content: true,
        rating: true,
        user: { id: true, name: true },
        book: { id: true, title: true }
      }
    });
  }

  async findOne(id: number): Promise<Review | null> {
    const review = await this.repoReview.findOne({
      relations: { 'user': true, 'book': true },
      where: { id: id },
      select: {
        id: true,
        content: true,
        rating: true,
        user: { id: true, name: true },
        book: { id: true, title: true }
      }
    });
    if (!review) throw new NotFoundException('Review not found');
    return review;
  }

  async update(reviewId: number, updateReviewDto: UpdateReviewDto, userId: number, role: Role): Promise<Review | null> {
  const review = await this.repoReview.findOne({ where: { id: reviewId }, relations: { 'user': true } });
  if (!review) throw new NotFoundException('Review not found');
  if(userId !== review.user.id && role !== Role.ADMIN) throw new ForbiddenException('You can only update your own reviews');
  await this.repoReview.update(reviewId, updateReviewDto);
  return this.findOne(reviewId);
  }

  async remove(reviewId: number, userId: number, role: Role): Promise<void> {
    const review = await this.repoReview.findOne({ where: { id: reviewId }, relations: { 'user': true } });
    if (!review) throw new NotFoundException('Review not found');
    if(userId !== review.user.id && role !== Role.ADMIN) throw new ForbiddenException('You can only delete your own reviews');
      await this.repoReview.remove(review);
  }

    //      ---Encontrar las afinidades---
  async getAffinity(userId: number) {
  // 1. Traer los ids de los libros que yo califiqué
  const myReviews = await this.repoReview.find({
    where: { user: { id: userId } },
    relations: { book: true }
  });

  const myBookIds = myReviews.map(r => r.book.id);
  if (myBookIds.length === 0) return [];

  // 2. Buscar reseñas de otros usuarios en esos mismos libros
  const otherReviews = await this.repoReview.find({
    where: { book: { id: In(myBookIds) } },
    relations: { user: true, book: true }
  });

  // 3. Comparar ratings y filtrar afines
  return otherReviews
    .filter(r => r.user.id !== userId) // excluir al usuario solicitante
    .filter(r => {
      const myRating = myReviews.find(mr => mr.book.id === r.book.id)?.rating; // rating que yo di a ese libro
      return myRating !== undefined && Math.abs(myRating - r.rating) <= 1; // afinidad si la diferencia de ratings es 1 o menos
    })
    .map(r => ({
      titulo: r.book.title,
      lector: r.user.name,
      suRating: r.rating,
      miRating: myReviews.find(mr => mr.book.id === r.book.id)?.rating
    }));
  }
}
