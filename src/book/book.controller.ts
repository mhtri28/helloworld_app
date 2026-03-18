import { Controller, Get, Param, Query } from '@nestjs/common';
import { BookService } from './book.service';

@Controller('book')
export class BookController {
  constructor(private readonly bookService: BookService) {}

  @Get()
  findAll(): string {
    return this.bookService.findAll();
  }
  @Get('search')
  search(@Query('q') query: string): string {
    return this.bookService.search(query);
  }
  @Get(':id')
  findOne(@Param('id') id: string): string {
    return this.bookService.findOne(Number(id));
  }
}
