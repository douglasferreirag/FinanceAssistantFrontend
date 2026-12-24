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

import {
  ExpenseAnalyzeHistoryBodyComponent,
  AnalysisType
} from '../../layouts/bodies/expense-analyzehistory-body/expense-analyzehistory-body.component.js';

import { ExpenseAnalyzeHistoryHeaderComponent } from '../../layouts/headers/expense-analyzehistory-header/expense-analyzehistory-header.component.js';

import { FinancialStrategyResult } from '../../dtos/ai/responses/financial-strategy-result.js';


@Component({
  selector: 'app-expense-analyze-history',

  standalone: true,

  imports: [
    Footer,
    ExpenseAnalyzeHistoryHeaderComponent,
    ExpenseAnalyzeHistoryBodyComponent
  ],

  templateUrl: './expense-analyzehistory.html',

  styleUrl: './expense-analyzehistory.scss',

  changeDetection: ChangeDetectionStrategy.OnPush
})


export class ExpenseAnalyzeHistoryComponent implements OnInit {

  // =========================================
  // ESTADO DA APLICAÇÃO
  // =========================================

  messages: { sender: string; text: string }[] = [];

  analysisResult: FinancialStrategyResult | null = null;

  loading = false;

  loadingPersons = false;

  personsName: string[] = [];

  selectedPerson = '';

  analysisType: AnalysisType = 'GLOBAL';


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

        },

        error: (err) => {

          console.error('Erro ao carregar pessoas', err);

          this.personsName = [];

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
  // SELEÇÃO DA MODALIDADE DE ANÁLISE
  // =========================================

  onAnalysisTypeChange(type: AnalysisType): void {

    this.cancelAnalysis();

    this.analysisType = type;

    this.selectedPerson = '';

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

    this.analysisResult = null;

    this.messages = [];

    this.cdr.markForCheck();

  }


  // =========================================
  // ENDPOINT DA ANÁLISE
  // =========================================

  private getAnalyzeUrl(): string {

    if (this.analysisType === 'INDIVIDUAL') {

      return `${this.API_URL}/expenses/analyzeExpensesByPerson/${encodeURIComponent(this.selectedPerson)}`;

    }

    return `${this.API_URL}/expenses/analyzeHistory`;

  }


  // =========================================
  // MENSAGEM INICIAL
  // =========================================

  private getAnalyzeMessage(): string {

    if (this.analysisType === 'INDIVIDUAL') {

      return `💬 Analisando o histórico financeiro de ${this.selectedPerson}...`;

    }

    return '💬 Analisando o histórico financeiro completo...';

  }


  // =========================================
  // EXECUTAR ANÁLISE
  // =========================================

  onAnalyze(): void {

    if (this.loading) {
      return;
    }


    if (
      this.analysisType === 'INDIVIDUAL' &&
      !this.selectedPerson.trim()
    ) {

      this.messages = [
        {
          sender: 'bot',
          text: '⚠️ Selecione uma pessoa antes de iniciar a análise.'
        }
      ];

      this.cdr.markForCheck();

      return;

    }


    this.loading = true;

    this.analysisResult = null;

    this.messages = [
      {
        sender: 'bot',
        text: this.getAnalyzeMessage()
      }
    ];

    this.cdr.markForCheck();


    this.analysisRequest = this.http

      .post<FinancialStrategyResult>(
        this.getAnalyzeUrl(),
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

          console.error('Erro ao analisar histórico', err);

          let errorMessage = 'Erro ao analisar histórico de gastos.';


          if (err.status === 429) {

            errorMessage = '⚠️ Limite de acessos à IA atingido. Tente novamente mais tarde.';

          } else if (err.status === 0) {

            errorMessage = '⚠️ Não foi possível conectar ao servidor. Verifique sua conexão.';

          } else if (err.status === 404) {

            errorMessage = '⚠️ Endpoint de análise não encontrado. Verifique a integração com o backend.';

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
