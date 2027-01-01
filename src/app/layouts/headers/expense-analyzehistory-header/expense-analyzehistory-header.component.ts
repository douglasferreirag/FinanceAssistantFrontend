import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

// ANGULAR MATERIAL
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-expense-analyzehistory-header',
  standalone: true,

  imports: [
    MatToolbarModule,
    MatButtonModule
  ],

  templateUrl: './expense-analyzehistory-header.html',
  styleUrl: './expense-analyzehistory-header.scss',

  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExpenseAnalyzeHistoryHeaderComponent {

  // =========================================
  // DADOS RECEBIDOS DO COMPONENTE PAI
  // =========================================

  @Input() loading = false;

  // =========================================
  // EVENTOS ENVIADOS AO COMPONENTE PAI
  // =========================================

  @Output() goHome = new EventEmitter<void>();

  @Output() analyze = new EventEmitter<void>();

  @Output() clear = new EventEmitter<void>();

}
