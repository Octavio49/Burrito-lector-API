import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from 'src/book/entities/book.entity';
import { User } from 'src/user/entities/user.entity';
import { Review } from 'src/review/entities/review.entity';
import { Role } from 'src/enum/role';
import { DashboardResponseDto } from './dto/dashboard-response.dto';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(Book) private repoBook: Repository<Book>,
    @InjectRepository(User) private repoUser: Repository<User>,
    @InjectRepository(Review) private repoReview: Repository<Review>
  ) {}

  async getDashboard(): Promise<DashboardResponseDto> {
    const totalLibros = await this.repoBook.count();
    const totalLectores = await this.repoUser.count({ where: { role: Role.USER } });
    const { avg } = await this.repoReview
      .createQueryBuilder('review')
      .select('AVG(review.rating)', 'avg')
      .getRawOne();

    return {
      totalLibros,
      totalLectores,
      promedioRating: parseFloat(Number(avg).toFixed(1))
    };
  }
}