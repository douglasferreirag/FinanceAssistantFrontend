import {
  HttpClient,
  HttpErrorResponse
} from '@angular/common/http';

import {
  ChangeDetectorRef,
  Component
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { finalize } from 'rxjs';

import { NavigationService } from '../../services/NavigationService.js';

import { Footer } from "../../layouts/footer/footer.js";



import { ExpenseListHeaderComponent } from "../../layouts/headers/expense-list-header/expense-list-header.js";

import { ExpenseResponse } from '../../dtos/app/responses/expense-response.js';
import { ExpenseListMainComponent } from '../../layouts/mains/expense-list-main/expense-list-main.js';


@Component({

  selector: 'app-expense-list',

  standalone: true,

  imports: [
    CommonModule,
    Footer,
    ExpenseListMainComponent ,
    ExpenseListHeaderComponent
  ],

  templateUrl: './expense-list.html',

  styleUrls: ['./expense-list.scss'],

})


export class ExpenseListComponent {


  // ==============================
  // DADOS
  // ==============================

  expenses: ExpenseResponse[] = [];


  // ==============================
  // CONTROLE DE ESTADO
  // ==============================

  loading = false;

  exporting = false;

  errorMessage: string | null = null;


  // ==============================
  // API
  // ==============================

  private readonly apiUrl =
    'http://localhost:8080/api/expenses';


  constructor(

    private http: HttpClient,

    public navigation: NavigationService,

    private cdr: ChangeDetectorRef

  ) {}


  // ==============================
  // IMPORTAR GASTOS
  // ==============================

  importExpenses(): void {


    this.loading = true;

    this.errorMessage = null;


    this.http

      .get<ExpenseResponse[]>(
        `${this.apiUrl}/findAllWithCategoryAndPerson`
      )

      .pipe(

        finalize(() => {

          this.loading = false;

          this.cdr.markForCheck();

        })

      )

      .subscribe({

        next: (response) => {


          this.expenses = [...response];


          console.log(
            'Gastos importados:',
            this.expenses
          );


          this.cdr.markForCheck();

        },


        error: (error: HttpErrorResponse) => {


          console.error(
            'Erro ao importar gastos:',
            error
          );


          this.expenses = [];

          this.errorMessage = this.handleHttpError(error);


          this.cdr.markForCheck();

        }

      });

  }


  // ==============================
  // EXPORTAR GASTOS
  // ==============================

  exportTable(): void {


    this.exporting = true;

    this.errorMessage = null;


    this.http

      .get<ExpenseResponse[]>(
        `${this.apiUrl}/listAll`
      )

      .pipe(

        finalize(() => {

          this.exporting = false;

          this.cdr.markForCheck();

        })

      )

      .subscribe({

        next: (expenses) => {


          const header = [

            "Descrição",

            "Data",

            "Valor",

            "Categoria",

            "Pessoa"

          ];


          const rows = expenses.map(expense => [

            expense.description ?? "",

            expense.expenseDate

              ? new Date(expense.expenseDate)
                  .toLocaleDateString("pt-BR")

              : "",

            Number(expense.cost ?? 0).toLocaleString(
              "pt-BR",
              {
                style: "currency",
                currency: "BRL"
              }
            ),

            expense.categoryName ?? "",

            expense.personName ?? ""

          ]);


          const csvContent = [

            header.join(";"),

            ...rows.map(row => row.join(";"))

          ].join("\n");


          const blob = new Blob(

            ["\uFEFF" + csvContent],

            {
              type: "text/csv;charset=utf-8;"
            }

          );


          const url = window.URL.createObjectURL(blob);


          const link = document.createElement("a");

          link.href = url;

          link.download = "gastos_exportados.csv";


          document.body.appendChild(link);

          link.click();

          document.body.removeChild(link);


          window.URL.revokeObjectURL(url);


          console.log(
            "Arquivo exportado com sucesso!"
          );

        },


        error: (error: HttpErrorResponse) => {


          console.error(
            "Erro ao exportar gastos:",
            error
          );


          this.errorMessage = this.handleHttpError(error);


          this.cdr.markForCheck();

        }

      });

  }


  // ==============================
  // TRATAMENTO DE EXCEÇÕES
  // ==============================

  private handleHttpError(error: HttpErrorResponse): string {


    // Falha de conexão.

    if (error.status === 0) {

      return 'Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.';

    }


    // Dados inválidos.

    if (error.status === 400) {

      return error.error?.message
        ?? 'Os dados enviados são inválidos.';

    }


    // Recurso não encontrado.

    if (error.status === 404) {

      return error.error?.message
        ?? 'Nenhum gasto foi encontrado.';

    }


    // Recurso já existente.

    if (error.status === 409) {

      return error.error?.message
        ?? 'Esta despesa já está cadastrada.';

    }


    // Serviço externo indisponível.

    if (error.status === 502) {

      return error.error?.message
        ?? 'Um serviço necessário está temporariamente indisponível.';

    }


    // Erro interno do servidor.

    if (error.status === 500) {

      return error.error?.message
        ?? 'Ocorreu um erro interno no servidor. Tente novamente mais tarde.';

    }


    // Outros erros.

    return error.error?.message
      ?? 'Ocorreu um erro inesperado ao processar sua solicitação.';

  }


  // ==============================
  // EVENTOS DO COMPONENTE
  // ==============================

  onRenderExpenses(): void {

    this.importExpenses();

  }


  goHome(): void {

    this.navigation.goTo('');

  }


}
