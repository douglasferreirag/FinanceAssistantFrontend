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

// =========================================
// COMPONENTES
// =========================================

import { Footer } from '../../layouts/footer/footer.js';

import { NavigationService } from '../../services/NavigationService.js';

import {

  AnalysisType,
  ExpenseAnalyzeHistoryMainComponent
} from '../../layouts/mains/expense-analyzehistory-main/expense-analyzehistory-main.component.js';

import {
  ExpenseAnalyzeHistoryHeaderComponent
} from '../../layouts/headers/expense-analyzehistory-header/expense-analyzehistory-header.component.js';

// =========================================
// DTO
// =========================================

import {
  FinancialStrategyResult
} from '../../dtos/ai/responses/financial-strategy-result.js';

// =========================================
// EXCEPTIONS
// =========================================

import {
  PersonLoadException
} from '../../exceptions/features/person/person-load.exception.js';

import {
  ExpenseAnalyzeException
} from '../../exceptions/features/expense/expense-analyze.exception.js';

import {
  ErrorHandlerService
} from '../../exceptions/services/error-handler.service.js';


@Component({
  selector: 'app-expense-analyze-history',

  standalone: true,

  imports: [
    Footer,
    ExpenseAnalyzeHistoryHeaderComponent,
    ExpenseAnalyzeHistoryMainComponent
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


  // =========================================
  // CONSTRUTOR
  // =========================================

  constructor(
    private http: HttpClient,
    public navigation: NavigationService,
    private cdr: ChangeDetectorRef,
    private destroyRef: DestroyRef,
    private errorHandler: ErrorHandlerService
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

        error: (error) => {

          const exception = this.errorHandler.handleError(
            new PersonLoadException(error)
          );

          this.messages = [
            {
              sender: 'bot',
              text: exception.message
            }
          ];

          this.personsName = [];

          console.error(
            'Erro ao carregar pessoas:',
            exception
          );

          this.cdr.markForCheck();

        }

      });

  }


  // =========================================
  // CANCELAMENTO DE ANÁLISE
  // =========================================

  private cancelAnalysis(): void {

    if (this.analysisRequest) {

      this.analysisRequest.unsubscribe();

      this.analysisRequest = undefined;

    }

    this.loading = false;

    this.cdr.markForCheck();

  }


  // =========================================
  // SELEÇÃO DA MODALIDADE DE ANÁLISE
  // =========================================

  onAnalysisTypeChange(type: AnalysisType): void {

    if (this.analysisType === type) {
      return;
    }

    // CANCELA EVENTUAL ANÁLISE EM ANDAMENTO

    this.cancelAnalysis();

    // ATUALIZA A MODALIDADE

    this.analysisType = type;

    // LIMPA OS DADOS ANTERIORES

    this.selectedPerson = '';

    this.analysisResult = null;

    this.messages = [];

    this.cdr.markForCheck();

  }


  // =========================================
  // SELEÇÃO DA PESSOA
  // =========================================

  onPersonSelected(personName: string): void {

    // CANCELA EVENTUAL ANÁLISE EM ANDAMENTO

    this.cancelAnalysis();

    // ATUALIZA A PESSOA SELECIONADA

    this.selectedPerson = personName;

    // LIMPA RESULTADOS ANTERIORES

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

    // EVITA MÚLTIPLAS REQUISIÇÕES

    if (this.loading) {
      return;
    }

    // VALIDAÇÃO DA PESSOA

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

    // =========================================
    // PREPARAÇÃO DA ANÁLISE
    // =========================================

    this.loading = true;

    this.analysisResult = null;

    this.messages = [
      {
        sender: 'bot',
        text: this.getAnalyzeMessage()
      }
    ];

    this.cdr.markForCheck();


    // =========================================
    // REQUISIÇÃO AO BACKEND
    // =========================================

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

        // =========================================
        // SUCESSO
        // =========================================

        next: (response) => {

          console.log(
            'RESPOSTA RECEBIDA DO BACKEND:',
            response
          );

          this.analysisResult = response;

          this.messages = [];

          this.cdr.markForCheck();

        },


        // =========================================
        // ERRO
        // =========================================

        error: (error) => {

          const exception = this.errorHandler.handleError(
            new ExpenseAnalyzeException(error)
          );

          this.messages = [
            {
              sender: 'bot',
              text: exception.message
            }
          ];

          this.analysisResult = null;

          console.error(
            'Erro ao analisar histórico financeiro:',
            exception
          );

          this.cdr.markForCheck();

        }

      });

  }


  // =========================================
  // LIMPAR ANÁLISE
  // =========================================

  onClear(): void {

    // INTERROMPE A REQUISIÇÃO SE ESTIVER EM ANDAMENTO

    this.cancelAnalysis();

    // LIMPA MENSAGENS E RESULTADOS

    this.messages = [];

    this.analysisResult = null;

    // RESTAURA OS FILTROS INICIAIS

    this.selectedPerson = '';

    this.analysisType = 'GLOBAL';

    this.cdr.markForCheck();

  }


  // =========================================
  // NAVEGAÇÃO
  // =========================================

  onGoHome(): void {

    // INTERROMPE EVENTUAL ANÁLISE

    this.cancelAnalysis();

    // RETORNA À PÁGINA INICIAL

    this.navigation.goTo('');

  }

}
