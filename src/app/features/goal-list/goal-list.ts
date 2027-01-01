import {
  ChangeDetectorRef,
  Component
} from '@angular/core';

import {
  HttpClient,
  HttpErrorResponse
} from '@angular/common/http';

import {
  CommonModule
} from '@angular/common';

import {
  finalize
} from 'rxjs';

import {
  NavigationService
} from '../../services/NavigationService.js';

import {
  Footer
} from "../../layouts/footer/footer.js";

import {
  GoalListMain
} from "../../layouts/mains/goal-list-main/goal-list-main.js";

import {
  GoalListHeader
} from '../../layouts/headers/goal-list-header/goal-list-header.js';

import {
  GoalResponse
} from '../../dtos/app/responses/goal-response.js';


@Component({

  selector: 'app-goal-list',

  standalone: true,

  imports: [
    CommonModule,
    Footer,
    GoalListHeader,
    GoalListMain
  ],

  templateUrl: './goal-list.html',

  styleUrl: './goal-list.scss',

})


export class GoalListComponent {


  // =========================================
  // DADOS
  // =========================================

  goals: GoalResponse[] = [];


  // =========================================
  // CONTROLE DE ESTADO
  // =========================================

  loading = false;

  errorMessage: string | null = null;


  // =========================================
  // CONFIGURAÇÕES
  // =========================================

  private readonly API_URL =
    'http://localhost:8080/api/goals';


  constructor(

    private http: HttpClient,

    public navigation: NavigationService,

    private cdr: ChangeDetectorRef

  ) {}


  // =========================================
  // IMPORTAR METAS
  // =========================================

  importGoals(): void {


    // Evita requisições simultâneas.

    if (this.loading) {

      return;

    }


    this.loading = true;

    this.errorMessage = null;


    this.http

      .get<GoalResponse[]>(
        `${this.API_URL}/findAll`
      )

      .pipe(

        finalize(() => {

          this.loading = false;

          this.cdr.markForCheck();

        })

      )

      .subscribe({

        next: (response) => {


          this.goals = [
            ...response
          ];


          console.log(
            'Metas importadas:',
            this.goals
          );


          this.cdr.markForCheck();

        },


        error: (error: HttpErrorResponse) => {


          console.error(
            'Erro ao importar metas:',
            error
          );


          this.goals = [];

          this.errorMessage = this.handleHttpError(error);


          this.cdr.markForCheck();

        }

      });

  }


  // =========================================
  // TRATAMENTO CENTRALIZADO DE ERROS
  // =========================================

  private handleHttpError(error: HttpErrorResponse): string {


    // Falha de conexão.

    if (error.status === 0) {

      return '⚠️ Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.';

    }


    // Requisição inválida.

    if (error.status === 400) {

      return error.error?.message
        ?? '⚠️ A solicitação enviada é inválida.';

    }


    // Meta não encontrada.

    if (error.status === 404) {

      return error.error?.message
        ?? '⚠️ Não foi possível encontrar as metas solicitadas.';

    }


    // Conflito de dados.

    if (error.status === 409) {

      return error.error?.message
        ?? '⚠️ Foi identificado um conflito ao consultar as metas.';

    }


    // Erro interno.

    if (error.status === 500) {

      return error.error?.message
        ?? '⚠️ Ocorreu um erro interno no servidor ao carregar as metas. Tente novamente mais tarde.';

    }


    // Serviço indisponível.

    if (error.status === 502) {

      return error.error?.message
        ?? '⚠️ Um serviço necessário está temporariamente indisponível.';

    }


    // Outros erros.

    return error.error?.message
      ?? '⚠️ Ocorreu um erro inesperado ao carregar as metas.';

  }


  // =========================================
  // EVENTO DE RENDERIZAÇÃO
  // =========================================

  onRenderGoals(): void {

    this.importGoals();

  }


  // =========================================
  // NAVEGAÇÃO
  // =========================================

  goHome(): void {

    this.navigation.goTo('');

  }

}
