import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { Book } from './entities/book.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from 'src/review/entities/review.entity';
import { Role } from 'src/enum/role';

@Injectable()
export class BookService {

  constructor(@InjectRepository(Book) private repoBook: Repository<Book>,
    @InjectRepository(Review) private repoReview: Repository<Review>) {
  }


  create(createBookDto: CreateBookDto, portada?: string): Promise<Book> {
    const book = this.repoBook.create({ ...createBookDto, portada });
    return this.repoBook.save(book);
  }

  async findAll(): Promise<Book[]> {
    return this.repoBook.find();
  }

  async findOne(id: number, userId: number, role: Role): Promise<any> {
    const book = await this.repoBook.findOneBy({ id });
    if (!book) throw new NotFoundException('Book not found');

    let myReview: Review | null = null;
    if (role === Role.USER) {
      myReview = await this.repoReview.findOne({
        where: { book: { id }, user: { id: userId } }
      });
    }

    return { ...book, myReview };
  }

  async findOneCall(id: number): Promise<Book | null> {
    const book = await this.repoBook.findOneBy({ id });
    if (!book) throw new NotFoundException('Book not found');
    return book;
  }

  async update(id: number, updateBookDto: UpdateBookDto, portada?: string): Promise<Book | null> {
    const book = await this.repoBook.findOneBy({ id: id });
    if (!book) throw new NotFoundException('Book not found');
    await this.repoBook.update(id, {
      ...updateBookDto,
      ...(portada && { portada }) // solo actualiza portada si viene una nueva
    }); //Solamente actualiza la portada si se proporciona una nueva, de lo contrario mantiene la existente
    return this.findOneCall(id); // Devuelve el libro actualizado, el userId y role no son relevantes aquí
  }

  async remove(id: number): Promise<void> {
    const book = await this.findOneCall(id);
    if (!book) throw new NotFoundException('Book not found');
    await this.repoReview.delete({ book: { id } });
    await this.repoBook.remove(book);
  }
}
