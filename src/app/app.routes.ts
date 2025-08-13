import { Routes } from '@angular/router';
import {BookCatalog} from './components/book-catalog/book-catalog';
import {PreviewBookInfo} from './components/preview-book-info/preview-book-info';

export const routes: Routes = [
  { path: '', redirectTo: '/books', pathMatch: 'full' },
  { path: 'books', component: BookCatalog },
  { path: 'book/:id', component: PreviewBookInfo },
];
