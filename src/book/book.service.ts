import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookInput } from './dto/create-book.input';
import { UpdateBookInput } from './dto/update-book.input';
import { InjectRepository } from '@nestjs/typeorm';
import { Book } from './entities/book.entity';
import { Repository } from 'typeorm';

@Injectable()
export class BookService {
  constructor(@InjectRepository(Book) private bookRepo: Repository<Book>) {}
  async create(createBookInput: CreateBookInput) {
    const book = this.bookRepo.create(createBookInput)
    return await this.bookRepo.save(book)
  }

  async findAll() {
    const books = await this.bookRepo.find()

    if (books.length > 0) {
      return books
    }
    return new NotFoundException("Books not found");
  }

  async findOne(id: number) {
    const foundedBook = await this.bookRepo.findOne({where: {id}})

    if(!foundedBook) throw new NotFoundException("Book not found")
    return foundedBook;
  }

  async update(id: number, updateBookInput: UpdateBookInput) {
    const foundedBook = await this.bookRepo.findOne({where: {id}})

    if(!foundedBook) throw new NotFoundException("Book not found")

      await this.bookRepo.update(id, updateBookInput);
    return await this.bookRepo.findOne({where: {id}})
  }

  async remove(id: number) {

  const foundedBook = await this.bookRepo.findOne({where: {id}})

  if(!foundedBook) throw new NotFoundException("Book not found")    

    const result = await this.bookRepo.delete(id)
    
    return {deleteCount: result.affected ?? 0};
  }
}
