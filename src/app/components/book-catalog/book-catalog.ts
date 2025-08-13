import {Component, DestroyRef, inject, OnInit, signal} from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef,
  MatTable
} from '@angular/material/table';
import {Book} from '../../interfaces';
import {RouterLink} from '@angular/router';
import {BookService} from '../../services/book-service';
import {MatButton} from '@angular/material/button';
import {MatToolbar} from '@angular/material/toolbar';
import {MatDialog} from '@angular/material/dialog';
import {BookAddForm} from '../book-add-form/book-add-form';
import {MatFormField, MatInput} from '@angular/material/input';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {MatSelect} from '@angular/material/select';
import {MatOption} from '@angular/material/core';

@Component({
  selector: 'app-book-catalog',
  imports: [
    MatTable,
    MatColumnDef,
    MatHeaderCell,
    MatCell,
    MatHeaderCellDef,
    MatCellDef,
    MatHeaderRow,
    MatRow,
    MatHeaderRowDef,
    MatRowDef,
    RouterLink,
    MatButton,
    MatToolbar,
    MatInput,
    FormsModule,
    MatFormField,
    ReactiveFormsModule,
    MatSelect,
    MatOption
  ],
  templateUrl: './book-catalog.html',
  styleUrl: './book-catalog.scss',
  standalone: true,
})
export class BookCatalog implements OnInit {
  books = signal<Book[]>([]);
  displayedColumns: string[] = ['demo-name', 'demo-author', 'demo-price'];
  searchForm!: FormGroup;
  fieldSearch: string = 'name';
  private readonly bookService = inject(BookService);
  private readonly destroyRef = inject(DestroyRef);
  readonly dialog: MatDialog = inject(MatDialog);

  ngOnInit(): void {
    this.searchForm = new FormGroup({
      dataToSearch: new FormControl(''),
    });
    this.onChangesSearchForm(this.searchForm);
    this.books.set(this.bookService.getAllBooks());
  }

  private onChangesSearchForm(searchForm: FormGroup) {
    searchForm.valueChanges.pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(value => {
      if (value.dataToSearch) {
        this.books.set(this.search(value.dataToSearch));
        return;
      } else {
        this.books.set(this.bookService.getAllBooks());
      }
    })
  }

  private search(value: string) {
    let result: Book[];
    if (this.fieldSearch === 'name') {
      result = this.bookService.getAllBooks().filter(book => book.name.toLowerCase().includes(value.toLowerCase()));
    } else {
      result = this.bookService.getAllBooks().filter(book => book.author.toLowerCase().includes(value.toLowerCase()));
    }
    return result;
  }

  removeSearchValue() {
    this.searchForm.get('dataToSearch')?.setValue('');
  }

  openAddedBookDialog() {
    this.dialog.open(BookAddForm, {
      disableClose: true,
    }).afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef)).subscribe((confirm: boolean) => {
      if (confirm) {
        this.books.set(this.bookService.getAllBooks());
      }
    });
  }
}
