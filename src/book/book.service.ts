import { Injectable } from '@nestjs/common';

@Injectable()
export class BookService {
  findAll(): string {
    return 'This action returns all books (from service)';
  }

  findOne(id: number): string {
    return `This action returns book with id = ${id}`;
  }

  search(query: string): string {
    return `Search result for: ${query}`;
  }
}
