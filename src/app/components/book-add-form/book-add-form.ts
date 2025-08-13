import {Component, inject, OnInit} from '@angular/core';
import {
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {MatButton} from '@angular/material/button';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {BookService} from '../../services/book-service';

@Component({
  selector: 'app-book-add-form',
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatFormField,
    MatButton,
    MatInput,
    MatDialogActions,
    MatLabel,
    ReactiveFormsModule
  ],
  templateUrl: './book-add-form.html',
  styleUrl: './book-add-form.scss',
  standalone: true,
})
export class BookAddForm implements OnInit {
  bookAddForm!: FormGroup;
  private readonly dialogRef = inject(MatDialogRef<BookAddForm>);
  private readonly bookService = inject(BookService);

  ngOnInit(): void {
    this.bookAddForm = new FormGroup({
      name: new FormControl(''),
      author: new FormControl(''),
      price: new FormControl(''),
      description: new FormControl('')
    });
  }

  cancelDialog() {
    this.dialogRef.close();
  }

  confirmDialog() {
    this.bookService.addBook(this.bookAddForm.value);
    this.dialogRef.close(true);
  }
}
