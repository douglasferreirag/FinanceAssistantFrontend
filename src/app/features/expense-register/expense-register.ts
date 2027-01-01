import {
  Component,
  Output,
  EventEmitter,
  ViewChild,
  ChangeDetectorRef,
  OnInit
} from '@angular/core';

import {
  FormsModule
} from '@angular/forms';

import {
  HttpClient,
  HttpErrorResponse
} from '@angular/common/http';

import {
  finalize
} from 'rxjs';

import { Footer } from "../../layouts/footer/footer.js";

import { ExpenseRegisterHeaderComponent } from "../../layouts/headers/expense-register-header/expense-register-header.js";

import { ExpenseRegisterMainComponent } from "../../layouts/mains/expense-register-main/expense-register-main.js";

import { NavigationService } from '../../services/NavigationService.js';

import { ExpenseRequest } from '../../dtos/app/requests/expense-request.js';

import { LookupDataService } from '../../services/LookupDataService.js';


@Component({

  selector: 'app-expense-form',

  standalone: true,

  imports: [
    FormsModule,
    Footer,
    ExpenseRegisterHeaderComponent,
    ExpenseRegisterMainComponent
  ],

  templateUrl: './expense-register.component.html',

  styleUrls: ['./expense-register.component.scss']

})


export class ExpenseRegisterComponent implements OnInit {


  // =========================================
  // DADOS DA DESPESA
  // =========================================

  expense: ExpenseRequest = {

    description: '',

    cost: 0,

    expenseDate: new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      new Date().getDate()
    ),

    categoryName: '',

    personName: ''

  };


  // =========================================
  // REFERÊNCIAS E EVENTOS
  // =========================================

  @ViewChild(ExpenseRegisterMainComponent)
  expensemain!: ExpenseRegisterMainComponent;


  @Output()
  closed = new EventEmitter<void>();


  // =========================================
  // DADOS AUXILIARES
  // =========================================

  categoriesName: string[] = [];

  personsName: string[] = [];


  // =========================================
  // CONTROLE DE ESTADO
  // =========================================

  loading = false;

  loadingCategories = false;

  loadingPersons = false;


  // =========================================
  // CONFIGURAÇÕES
  // =========================================

  private readonly API_URL = 'http://localhost:8080/api';


  constructor(

    private http: HttpClient,

    private lookupDataService: LookupDataService,

    public navigation: NavigationService,

    private cdr: ChangeDetectorRef

  ) {}


  // =========================================
  // INICIALIZAÇÃO
  // =========================================

  ngOnInit(): void {

    this.onImportCategories();

    this.onImportPersons();

  }


  // =========================================
  // CADASTRAR DESPESA
  // =========================================

  onSubmit(): void {


    // Evita envios duplicados.

    if (this.loading) {

      return;

    }


    // =====================================
    // VALIDAR DESCRIÇÃO
    // =====================================

    if (
      !this.expense.description ||
      this.expense.description.trim() === ''
    ) {

      alert('⚠️ A descrição não pode estar vazia.');

      return;

    }


    // =====================================
    // VALIDAR VALOR
    // =====================================

    if (
      !Number.isFinite(this.expense.cost) ||
      this.expense.cost <= 0
    ) {

      alert('⚠️ O valor deve ser maior que zero.');

      return;

    }


    // =====================================
    // VALIDAR DATA
    // =====================================

    if (
      !this.expense.expenseDate ||
      isNaN(new Date(this.expense.expenseDate).getTime())
    ) {

      alert('⚠️ Informe uma data válida para o gasto.');

      return;

    }


    // =====================================
    // VALIDAR CATEGORIA
    // =====================================

    if (
      !this.expense.categoryName ||
      this.expense.categoryName === 'Selecione...'
    ) {

      alert('⚠️ A categoria deve ser selecionada.');

      return;

    }


    // =====================================
    // VALIDAR PESSOA
    // =====================================

    if (
      !this.expense.personName ||
      this.expense.personName === 'Selecione...'
    ) {

      alert('⚠️ A pessoa que realizou o gasto deve ser selecionada.');

      return;

    }


    // =====================================
    // INICIAR CADASTRO
    // =====================================

    this.loading = true;

    this.cdr.markForCheck();


    this.http

      .post<ExpenseRequest>(
        `${this.API_URL}/expenses/save`,
        this.expense
      )

      .pipe(

        finalize(() => {

          this.loading = false;

          this.cdr.markForCheck();

        })

      )

      .subscribe({

        next: (response) => {


          alert(
            `✅ Gasto cadastrado com sucesso: ${response.description}`
          );


          console.log(
            'Despesa cadastrada:',
            response
          );


        },


        error: (error: HttpErrorResponse) => {


          console.error(
            'Erro ao cadastrar gasto:',
            error
          );


          alert(
            this.handleHttpError(error)
          );


        }

      });

  }


  // =========================================
  // LIMPAR FORMULÁRIO
  // =========================================

  onClear(): void {


    if (this.loading) {

      return;

    }


    this.expense = {

      description: '',

      cost: 0,

      expenseDate: new Date(
        new Date().getFullYear(),
        new Date().getMonth(),
        new Date().getDate()
      ),

      categoryName: '',

      personName: ''

    };


    this.categoriesName = [];

    this.personsName = [];


    this.onImportCategories();

    this.onImportPersons();


    this.cdr.markForCheck();

  }


  // =========================================
  // SELEÇÃO DE CATEGORIA
  // =========================================

  onCategorySelected(name: string): void {

    this.expense.categoryName = name;

  }


  // =========================================
  // SELEÇÃO DE PESSOA
  // =========================================

  onPersonSelected(name: string): void {

    this.expense.personName = name;

  }


  // =========================================
  // NAVEGAÇÃO
  // =========================================

  goHome(): void {

    this.navigation.goTo('');

  }


  // =========================================
  // IMPORTAR CATEGORIAS
  // =========================================

  onImportCategories(): void {


    this.loadingCategories = true;

    this.lookupDataService

      .getCategories()

      .pipe(

        finalize(() => {

          this.loadingCategories = false;

          this.cdr.markForCheck();

        })

      )

      .subscribe({

        next: (categories) => {


          this.categoriesName = [
            ...categories
          ];


          console.log(
            'Categorias carregadas:',
            this.categoriesName
          );


          this.cdr.markForCheck();

        },


        error: (error: HttpErrorResponse) => {


          console.error(
            'Erro ao carregar categorias:',
            error
          );


          this.categoriesName = [];


          alert(
            'Erro ao carregar categorias: ' +
            this.handleHttpError(error)
          );


          this.cdr.markForCheck();

        }

      });

  }


  // =========================================
  // IMPORTAR PESSOAS
  // =========================================

  onImportPersons(): void {


    this.loadingPersons = true;

    this.lookupDataService

      .getPersons()

      .pipe(

        finalize(() => {

          this.loadingPersons = false;

          this.cdr.markForCheck();

        })

      )

      .subscribe({

        next: (persons) => {


          this.personsName = [
            ...persons
          ];


          console.log(
            'Pessoas carregadas:',
            this.personsName
          );


          this.cdr.markForCheck();

        },


        error: (error: HttpErrorResponse) => {


          console.error(
            'Erro ao carregar pessoas:',
            error
          );


          this.personsName = [];


          alert(
            'Erro ao carregar pessoas: ' +
            this.handleHttpError(error)
          );


          this.cdr.markForCheck();

        }

      });

  }


  // =========================================
  // TRATAMENTO CENTRALIZADO DE EXCEÇÕES
  // =========================================

  private handleHttpError(error: HttpErrorResponse): string {


    // =====================================
    // FALHA DE CONEXÃO
    // =====================================

    if (error.status === 0) {

      return '⚠️ Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.';

    }


    // =====================================
    // REQUISIÇÃO INVÁLIDA
    // =====================================

    if (error.status === 400) {

      return error.error?.message
        ?? '⚠️ Os dados informados são inválidos. Verifique os campos e tente novamente.';

    }


    // =====================================
    // RECURSO NÃO ENCONTRADO
    // =====================================

    if (error.status === 404) {

      return error.error?.message
        ?? '⚠️ Categoria, pessoa ou recurso solicitado não encontrado.';

    }


    // =====================================
    // CONFLITO DE DADOS
    // =====================================

    if (error.status === 409) {

      return error.error?.message
        ?? '⚠️ Foi identificado um conflito ao cadastrar a despesa.';

    }


    // =====================================
    // ERRO INTERNO
    // =====================================

    if (error.status === 500) {

      return error.error?.message
        ?? '⚠️ Ocorreu um erro interno no servidor durante o cadastro. Tente novamente mais tarde.';

    }


    // =====================================
    // SERVIÇO INDISPONÍVEL
    // =====================================

    if (error.status === 502) {

      return error.error?.message
        ?? '⚠️ Um serviço necessário está temporariamente indisponível.';

    }


    // =====================================
    // ERRO NÃO IDENTIFICADO
    // =====================================

    return error.error?.message

      ?? '⚠️ Ocorreu um erro inesperado ao processar sua solicitação.';

  }

}
