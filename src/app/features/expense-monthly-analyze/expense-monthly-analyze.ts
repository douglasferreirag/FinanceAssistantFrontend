
import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  DestroyRef
} from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { finalize, Subscription } from 'rxjs';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { Footer } from "../../layouts/footer/footer.js";
import { NavigationService } from '../../services/NavigationService.js';

import { FinancialStrategyResult } from '../../dtos/ai/responses/financial-strategy-result.js';

import { ExpenseMonthlyAnalyzeHeaderComponent } from '../../layouts/headers/expense-monthly-analyze-header/expense-monthly-analyze-header.component.js';

import { ExpenseMonthlyAnalyzeBodyComponent } from '../../layouts/bodies/expense-monthly-analyze-body/expense-monthly-analyze-body.component.js';


@Component({
  selector: 'app-expense-monthly-analyze',

  standalone: true,

  imports: [
    Footer,
    ExpenseMonthlyAnalyzeHeaderComponent,
    ExpenseMonthlyAnalyzeBodyComponent
  ],

  templateUrl: './expense-monthly-analyze.html',

  styleUrl: './expense-monthly-analyze.scss',

  changeDetection: ChangeDetectionStrategy.OnPush
})


export class ExpenseMonthlyAnalyzeComponent implements OnInit {

  // =========================================
  // ESTADO DA APLICAÇÃO
  // =========================================

  messages: { sender: string; text: string }[] = [];

  analysisResult: FinancialStrategyResult | null = null;

  loading = false;

  loadingPersons = false;

  personsName: string[] = [];

  selectedPerson = '';


  // =========================================
  // PERÍODO DA ANÁLISE
  // =========================================

  selectedMonth = new Date().getMonth() + 1;

  selectedYear = new Date().getFullYear();


  // =========================================
  // CONFIGURAÇÕES
  // =========================================

  private readonly API_URL = 'http://localhost:8080/api';

  private analysisRequest?: Subscription;


  constructor(
    private http: HttpClient,

    public navigation: NavigationService,

    private cdr: ChangeDetectorRef,

    private destroyRef: DestroyRef
  ) {}


  // =========================================
  // INICIALIZAÇÃO
  // =========================================

  ngOnInit(): void {

    this.importPersons();

  }


  // =========================================
  // IMPORTAÇÃO DAS PESSOAS
  // =========================================

  importPersons(): void {

    this.loadingPersons = true;

    this.http

      .get<string[]>(`${this.API_URL}/persons/names`)

      .pipe(

        takeUntilDestroyed(this.destroyRef),

        finalize(() => {

          this.loadingPersons = false;

          this.cdr.markForCheck();

        })

      )

      .subscribe({

        next: (persons) => {

          this.personsName = persons ?? [];

          this.cdr.markForCheck();

        },

        error: (err) => {

          console.error('Erro ao carregar pessoas', err);

          this.personsName = [];

          this.cdr.markForCheck();

        }

      });

  }


  // =========================================
  // CANCELAMENTO DE ANÁLISE
  // =========================================

  private cancelAnalysis(): void {

    this.analysisRequest?.unsubscribe();

    this.analysisRequest = undefined;

    this.loading = false;

  }


  // =========================================
  // LIMPAR RESULTADOS
  // =========================================

  private clearResults(): void {

    this.messages = [];

    this.analysisResult = null;

    this.cdr.markForCheck();

  }


  // =========================================
  // SELEÇÃO DA PESSOA
  // =========================================

  onPersonSelected(personName: string): void {

    this.cancelAnalysis();

    this.selectedPerson = personName;

    this.clearResults();

  }


  // =========================================
  // SELEÇÃO DO MÊS
  // =========================================

  onMonthSelected(month: number): void {

    this.cancelAnalysis();

    this.selectedMonth = month;

    this.clearResults();

  }


  // =========================================
  // SELEÇÃO DO ANO
  // =========================================

  onYearSelected(year: number): void {

    this.cancelAnalysis();

    this.selectedYear = year;

    this.clearResults();

  }


  // =========================================
  // MENSAGEM INICIAL
  // =========================================

  private getAnalyzeMessage(): string {

    const formattedMonth = String(this.selectedMonth).padStart(2, '0');

    return `💬 Analisando os gastos de ${this.selectedPerson} referentes a ${formattedMonth}/${this.selectedYear}...`;

  }


  // =========================================
  // EXECUTAR ANÁLISE
  // =========================================

  onAnalyze(): void {

    if (this.loading) {
      return;
    }


    // VALIDAR PESSOA

    if (!this.selectedPerson.trim()) {

      this.messages = [
        {
          sender: 'bot',
          text: '⚠️ Selecione uma pessoa antes de iniciar a análise.'
        }
      ];

      this.cdr.markForCheck();

      return;

    }


    // VALIDAR PERÍODO

    if (
      this.selectedMonth < 1 ||
      this.selectedMonth > 12 ||
      !Number.isInteger(this.selectedMonth) ||
      !Number.isInteger(this.selectedYear) ||
      this.selectedYear < 2000
    ) {

      this.messages = [
        {
          sender: 'bot',
          text: '⚠️ Selecione um mês e ano válidos para realizar a análise.'
        }
      ];

      this.cdr.markForCheck();

      return;

    }


    // INICIAR ANÁLISE

    this.loading = true;

    this.analysisResult = null;

    this.messages = [
      {
        sender: 'bot',
        text: this.getAnalyzeMessage()
      }
    ];

    this.cdr.markForCheck();


    // MONTAR URL DA ANÁLISE

    const person = encodeURIComponent(this.selectedPerson);

    const url = `${this.API_URL}/expenses/analyzeExpensesByPeriodAndPerson/${person}/${this.selectedYear}/${this.selectedMonth}`;


    // REQUISIÇÃO HTTP

    this.analysisRequest = this.http

      .post<FinancialStrategyResult>(
        url,
        {}
      )

      .pipe(

        takeUntilDestroyed(this.destroyRef),

        finalize(() => {

          this.loading = false;

          this.analysisRequest = undefined;

          this.cdr.markForCheck();

        })

      )

      .subscribe({

        next: (response) => {

          console.log('RESPOSTA RECEBIDA DO BACKEND:', response);

          this.analysisResult = response;

          this.messages = [];

          this.cdr.markForCheck();

        },

        error: (err) => {

          console.error('Erro ao analisar gastos mensais', err);

          let errorMessage = 'Erro ao analisar os gastos mensais.';


          if (err.status === 400) {

            errorMessage = '⚠️ Os parâmetros informados são inválidos. Verifique a pessoa e o período selecionados.';

          } else if (err.status === 404) {

            errorMessage = '⚠️ Pessoa, período ou endpoint de análise não encontrado.';

          } else if (err.status === 429) {

            errorMessage = '⚠️ Limite de acessos à IA atingido. Tente novamente mais tarde.';

          } else if (err.status === 0) {

            errorMessage = '⚠️ Não foi possível conectar ao servidor. Verifique sua conexão.';

          } else if (err.status === 500) {

            errorMessage = '⚠️ Ocorreu um erro interno durante a análise financeira. Tente novamente mais tarde.';

          }


          this.messages = [
            {
              sender: 'bot',
              text: errorMessage
            }
          ];

          this.analysisResult = null;

          this.cdr.markForCheck();

        }

      });

  }


  // =========================================
  // LIMPAR ANÁLISE
  // =========================================

  onClear(): void {

    this.cancelAnalysis();

    this.messages = [];

    this.analysisResult = null;

    this.selectedPerson = '';

    this.selectedMonth = new Date().getMonth() + 1;

    this.selectedYear = new Date().getFullYear();

    this.cdr.markForCheck();

  }


  // =========================================
  // NAVEGAÇÃO
  // =========================================

  onGoHome(): void {

    this.cancelAnalysis();

    this.navigation.goTo('');

  }

}

