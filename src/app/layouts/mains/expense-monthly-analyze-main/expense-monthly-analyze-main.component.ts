import { CommonModule } from '@angular/common';

import {
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

import { FormsModule } from '@angular/forms';

// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';

// DTO da análise financeira
import { FinancialStrategyResult } from '../../../dtos/ai/responses/financial-strategy-result.js';

@Component({
  selector: 'app-expense-monthly-analyze-main',
  imports: [
    CommonModule,
    FormsModule,

    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatProgressBarModule
  ],
  templateUrl: './expense-monthly-analyze-main.html',
  styleUrl: './expense-monthly-analyze-main.scss',
})
export class ExpenseMonthlyAnalyzeMainComponent {

  // =========================================
  // DADOS RECEBIDOS DO COMPONENTE PAI
  // =========================================

  @Input() messages: { sender: string; text: string }[] = [];

  @Input() personsName: string[] = [];

  @Input() loading = false;

  @Input() loadingPersons = false;

  @Input() analysisResult: FinancialStrategyResult | null = null;

  // =========================================
  // FILTRO DE PESSOA
  // =========================================

  @Input() selectedPerson = '';

  // =========================================
  // FILTRO DE PERÍODO
  // =========================================

  @Input() selectedMonth = new Date().getMonth() + 1;

  @Input() selectedYear = new Date().getFullYear();

  @Input() months = [
    { value: 1, label: 'Janeiro' },
    { value: 2, label: 'Fevereiro' },
    { value: 3, label: 'Março' },
    { value: 4, label: 'Abril' },
    { value: 5, label: 'Maio' },
    { value: 6, label: 'Junho' },
    { value: 7, label: 'Julho' },
    { value: 8, label: 'Agosto' },
    { value: 9, label: 'Setembro' },
    { value: 10, label: 'Outubro' },
    { value: 11, label: 'Novembro' },
    { value: 12, label: 'Dezembro' }
  ];

  @Input() years: number[] = this.generateYears();

  // =========================================
  // EVENTOS ENVIADOS AO COMPONENTE PAI
  // =========================================

  @Output()
  personSelected = new EventEmitter<string>();

  @Output()
  monthSelected = new EventEmitter<number>();

  @Output()
  yearSelected = new EventEmitter<number>();

  @Output()
  analyze = new EventEmitter<void>();

  @Output()
  clearAnalysis = new EventEmitter<void>();

  // =========================================
  // GERAR ANOS DISPONÍVEIS
  // =========================================

  private generateYears(): number[] {

    const currentYear = new Date().getFullYear();

    return Array.from(
      { length: 7 },
      (_, index) => currentYear - 5 + index
    );

  }

  // =========================================
  // SELEÇÃO DE PESSOA
  // =========================================

  onSelectionChange(person: string): void {

    this.personSelected.emit(person);

  }

  // =========================================
  // SELEÇÃO DE MÊS
  // =========================================

  onMonthChange(month: number): void {

    this.monthSelected.emit(month);

  }

  // =========================================
  // SELEÇÃO DE ANO
  // =========================================

  onYearChange(year: number): void {

    this.yearSelected.emit(year);

  }

  // =========================================
  // EXECUTAR ANÁLISE
  // =========================================

  onAnalyze(): void {

    if (this.loading) {
      return;
    }

    this.analyze.emit();

  }

  // =========================================
  // LIMPAR ANÁLISE
  // =========================================

  clear(): void {

    this.clearAnalysis.emit();

    this.personSelected.emit('');

  }

}
