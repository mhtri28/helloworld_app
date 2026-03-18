import { Controller, Get } from '@nestjs/common';

@Controller('books')
export class BookController {
  @Get()
  findAll(): string {
    return 'This action returns all books';
  }
  @Get(':id')
  findOne(): string {
    return 'This action returns a book';
  }
  @Get('search')
  search(): string {
    return 'This action searches for a book';
  }
}
