import { Controller, Get } from '@nestjs/common';

@Controller('book')
export class BookController {
  @Get()
  findAll(): string {
    return 'This action returns all books';
  }
}
