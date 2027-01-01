import { CommonModule } from '@angular/common';

import {
  ChangeDetectionStrategy,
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

export type AnalysisType = 'INDIVIDUAL' | 'GLOBAL';

@Component({
  selector: 'app-expense-analyzehistory-main',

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

  templateUrl: './expense-analyzehistory-main.html',
  styleUrl: './expense-analyzehistory-main.scss',

  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExpenseAnalyzeHistoryMainComponent {

  // =========================================
  // DADOS RECEBIDOS DO COMPONENTE PAI
  // =========================================

  @Input() messages: { sender: string; text: string }[] = [];

  @Input() personsName: string[] = [];

  @Input() loading = false;

  @Input() loadingPersons = false;

  @Input() analysisResult: FinancialStrategyResult | null = null;

  @Input() analysisType: AnalysisType = 'GLOBAL';

  @Input() selectedPerson = '';

  // =========================================
  // EVENTOS ENVIADOS AO COMPONENTE PAI
  // =========================================

  @Output()
  personSelected = new EventEmitter<string>();

  @Output()
  analysisTypeChange = new EventEmitter<AnalysisType>();

  @Output()
  analyze = new EventEmitter<void>();

  @Output()
  clearAnalysis = new EventEmitter<void>();

  // =========================================
  // SELEÇÃO DA MODALIDADE DE ANÁLISE
  // =========================================

  onAnalysisTypeChange(type: AnalysisType): void {

    if (this.analysisType === type) {
      return;
    }

    this.analysisTypeChange.emit(type);

    this.personSelected.emit('');

  }

  // =========================================
  // SELEÇÃO DA PESSOA
  // =========================================

  onSelectionChange(person: string): void {

    this.personSelected.emit(person);

  }

  // =========================================
  // EXECUTAR ANÁLISE
  // =========================================

  onAnalyze(): void {

    if (this.loading || this.loadingPersons) {
      return;
    }

    if (this.analysisType === 'INDIVIDUAL' && !this.selectedPerson) {
      return;
    }

    this.analyze.emit();

  }

  // =========================================
  // LIMPAR ANÁLISE
  // =========================================

  clear(): void {

    if (this.loading) {
      return;
    }

    this.clearAnalysis.emit();

    this.personSelected.emit('');

  }

}
