import {Component, DestroyRef, inject, OnInit, signal} from '@angular/core';
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from '@angular/material/card';
import {BookService} from '../../services/book-service';
import {Book} from '../../interfaces';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {MatButton} from '@angular/material/button';
import {MatToolbar} from '@angular/material/toolbar';

@Component({
  selector: 'app-preview-book-info',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatButton,
    MatToolbar,
    RouterLink
  ],
  templateUrl: './preview-book-info.html',
  styleUrl: './preview-book-info.scss',
  standalone: true,
})
export class PreviewBookInfo implements OnInit {
  id!: string;
  bookInfo = signal<Book | undefined>(undefined);
  private readonly bookService = inject(BookService);
  private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  ngOnInit(): void {
    this.activatedRoute.params.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
      if (this.id !== params['id']) {
        this.id = params['id'];
      }
    });
    this.bookInfo.set(this.bookService.getBookInfo(this.id));
  }
}
