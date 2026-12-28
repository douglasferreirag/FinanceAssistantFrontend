import { Component, EventEmitter, Output } from '@angular/core';

// Angular Material
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule
  ],
  selector: 'app-expense-monthly-analyze-header',
  styleUrl: './expense-monthly-analyze-header.scss',
  templateUrl: './expense-monthly-analyze-header.html',
})
export class ExpenseMonthlyAnalyzeHeaderComponent {

   @Output()
  goHome = new EventEmitter<void>();

  @Output()
  analyze = new EventEmitter<void>();

  @Output()
  clear = new EventEmitter<void>();

}
