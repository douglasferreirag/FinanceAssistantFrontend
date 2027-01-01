import {
  Component,
  OnDestroy
} from '@angular/core';

import {
  HttpClient,
  HttpErrorResponse
} from '@angular/common/http';

import {
  finalize
} from 'rxjs';

import {
  Chart,
  ChartType,
  registerables
} from 'chart.js';

import {
  NavigationService
} from '../../services/NavigationService.js';

import {
  Footer
} from '../../layouts/footer/footer.js';

import {
  DashBoardSummaryResponse
} from '../../dtos/app/responses/dashboardsummary-response.js';

import {
  ExpenseDashboardSummaryHeaderComponent
} from '../../layouts/headers/expense-dashboard-summary-header/expense-dashboard-summary-header.js';
import { ExpenseDashboardSummaryMainComponent } from '../../layouts/mains/expense-dashboard-summary-main/expense-dashboard-summary-main.js';



Chart.register(...registerables);


@Component({

  selector: 'app-expense-dashboard',

  standalone: true,

  templateUrl: './expense-dashboard-summary.component.html',

  styleUrls: ['./expense-dashboard-summary.scss'],

  imports: [
    Footer,
    ExpenseDashboardSummaryHeaderComponent,
   ExpenseDashboardSummaryMainComponent
  ]

})


export class ExpenseDashboardSummaryComponent implements OnDestroy {


  // ==============================
  // DASHBOARD
  // ==============================

  dashboard: DashBoardSummaryResponse = {

    totalExpenses: 0,
    highestExpense: 0,
    averageExpense: 0,
    totalRecords: 0

  };


  dashboardData: DashBoardSummaryResponse[] = [];


  // ==============================
  // GRÁFICOS
  // ==============================

  categoryChart!: Chart;

  monthlyChart!: Chart;

  private chart: Chart | null = null;


  // ==============================
  // CONTROLE DE ESTADO
  // ==============================

  loading = false;

  errorMessage: string | null = null;


  private readonly apiUrl =
    'http://localhost:8080/api/expenses';


  constructor(

    private http: HttpClient,

    public navigation: NavigationService

  ) {}


  // ==============================
  // NAVEGAÇÃO
  // ==============================

  onGoHome(): void {

    this.navigation.goTo('');

  }


  // ==============================
  // GERAR GRÁFICO
  // ==============================

  onGenerateGraphic(typegraphic: ChartType): void {


    // Evita requisições simultâneas.

    if (this.loading) {
      return;
    }


    this.loading = true;

    this.errorMessage = null;


    this.http

      .get<DashBoardSummaryResponse>(
        `${this.apiUrl}/dashboardSummary`
      )

      .pipe(

        finalize(() => {

          this.loading = false;

        })

      )

      .subscribe({

        next: (response) => {


          // Atualiza os dados do dashboard.

          this.dashboard = {

            totalExpenses: response.totalExpenses,

            highestExpense: response.highestExpense,

            averageExpense: response.averageExpense,

            totalRecords: response.totalRecords

          };


          const labels = [

            'Total Gasto',

            'Maior Gasto',

            'Média',

            'Registros'

          ];


          const values = [

            response.totalExpenses,

            response.highestExpense,

            response.averageExpense,

            response.totalRecords

          ];


          // Destrói o gráfico anterior.

          if (this.chart) {

            this.chart.destroy();

            this.chart = null;

          }


          // Cria o novo gráfico.

          this.chart = new Chart('dashboardChart', {

            type: typegraphic,

            data: {

              labels,

              datasets: [{

                label: 'Visão Geral Financeira',

                data: values,

                backgroundColor: [

                  '#0078d7',

                  '#ffcc00',

                  '#00b294',

                  '#e81123'

                ],

                borderColor: [

                  '#0078d7',

                  '#ffcc00',

                  '#00b294',

                  '#e81123'

                ],

                borderWidth: 1

              }]

            },

            options: {

              responsive: true,

              maintainAspectRatio: false,

              plugins: {

                title: {

                  display: true,

                  text: 'Resumo Financeiro'

                },

                legend: {

                  display: true,

                  position: 'bottom'

                }

              }

            }

          });

        },


        // ==============================
        // TRATAMENTO DE EXCEÇÕES
        // ==============================

        error: (error: HttpErrorResponse) => {

          console.error(
            'Erro ao carregar visão geral:',
            error
          );


          this.errorMessage = this.handleHttpError(error);

        }

      });

  }


  // ==============================
  // TRATAMENTO CENTRALIZADO DE ERROS
  // ==============================

  private handleHttpError(error: HttpErrorResponse): string {


    // Servidor indisponível ou falha de conexão.

    if (error.status === 0) {

      return 'Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.';

    }


    // Requisição inválida.

    if (error.status === 400) {

      return error.error?.message
        ?? 'A requisição enviada é inválida.';

    }


    // Recurso não encontrado.

    if (error.status === 404) {

      return error.error?.message
        ?? 'Não foi possível encontrar os dados solicitados.';

    }


    // Limite de requisições excedido.

    if (error.status === 429) {

      return error.error?.message
        ?? 'Muitas solicitações foram realizadas. Aguarde um momento e tente novamente.';

    }


    // Erro interno do servidor.

    if (error.status === 500) {

      return error.error?.message
        ?? 'Ocorreu um erro interno no servidor. Tente novamente mais tarde.';

    }


    // Outros erros.

    return error.error?.message
      ?? 'Ocorreu um erro inesperado ao carregar o dashboard.';

  }


  // ==============================
  // CANVAS PRONTO
  // ==============================

  onCanvasReady(canvasId: string): void {

    console.log(
      `Canvas ${canvasId} pronto para renderização`
    );

    this.onGenerateGraphic('bar');

  }


  // ==============================
  // DESTRUIÇÃO DO COMPONENTE
  // ==============================

  ngOnDestroy(): void {

    if (this.chart) {

      this.chart.destroy();

      this.chart = null;

    }

  }


}
