import { Injectable } from '@angular/core';
import {books} from '../../assets/book-catalog.json';
import {Book, BookDto} from '../interfaces';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  getAllBooks(): Book[] {
    return JSON.parse(JSON.stringify(books));
  }
  getBookInfo(bookId: string): Book | undefined {
    const parsedBooks: Book[] = JSON.parse(JSON.stringify(books));
    return parsedBooks.find((book: Book) => book.id === bookId);
  }
  addBook(book: BookDto) {
    const bookId = (books.length + 1).toString();
    books.push({id: bookId, ...book});
  }
}
