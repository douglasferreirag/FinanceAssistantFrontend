import {
  ChangeDetectorRef,
  Component
} from '@angular/core';

import {
  HttpClient,
  HttpErrorResponse
} from '@angular/common/http';

import { finalize } from 'rxjs';

import { Footer } from "../../layouts/footer/footer.js";

import { NavigationService } from '../../services/NavigationService.js';

import { PersonListHeader } from "../../layouts/headers/person-list-header/person-list-header.js";



import { PersonResponse } from '../../dtos/app/responses/person-response.js';
import { PersonListMainComponent } from '../../layouts/mains/person-list-main/person-list-main.js';


@Component({
  selector: 'app-person-list',
  standalone: true,

  imports: [
    Footer,
    PersonListHeader,
    PersonListMainComponent
  ],

  templateUrl: './person-list.html',
  styleUrl: './person-list.scss',
})
export class PersonListComponent {

  private readonly API_URL = 'http://localhost:8080/api/persons';

  persons: PersonResponse[] = [];

  loading = false;

  errorMessage: string | null = null;


  constructor(
    private http: HttpClient,
    public navigation: NavigationService,
    private cdr: ChangeDetectorRef
  ) {}


  // =====================================================
  // IMPORTAR PESSOAS
  // =====================================================

  importPersons(): void {

    if (this.loading) {
      return;
    }

    this.loading = true;

    this.errorMessage = null;

    this.http.get<PersonResponse[]>(
      `${this.API_URL}/findAll`
    )
    .pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.markForCheck();
      })
    )
    .subscribe({

      next: (res: PersonResponse[]) => {

        this.persons = [...res];

        console.log('Pessoas importadas:', this.persons);

        this.cdr.markForCheck();

      },

      error: (err: HttpErrorResponse) => {

        console.error('Erro ao importar pessoas:', err);

        this.persons = [];

        this.errorMessage = this.handleHttpError(err);

        this.cdr.markForCheck();

      }

    });

  }


  // =====================================================
  // TRATAMENTO DE ERROS HTTP
  // =====================================================

  private handleHttpError(error: HttpErrorResponse): string {

    const backendMessage = error.error?.message;

    switch (error.status) {

      case 0:
        return 'Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.';

      case 400:
        return backendMessage ||
          'A solicitação contém dados inválidos.';

      case 404:
        return backendMessage ||
          'Nenhuma pessoa foi encontrada.';

      case 409:
        return backendMessage ||
          'Não foi possível concluir a operação devido a um conflito.';

      case 429:
        return backendMessage ||
          'Muitas solicitações foram realizadas. Aguarde um momento e tente novamente.';

      case 500:
        return backendMessage ||
          'Ocorreu um erro interno no servidor ao buscar as pessoas.';

      case 502:
        return backendMessage ||
          'O servidor está temporariamente indisponível. Tente novamente mais tarde.';

      default:
        return backendMessage ||
          'Não foi possível carregar a lista de pessoas. Tente novamente.';

    }

  }


  // =====================================================
  // RENDERIZAR PESSOAS
  // =====================================================

  onRenderPersons(): void {

    this.importPersons();

  }


  // =====================================================
  // NAVEGAÇÃO
  // =====================================================

  goHome(): void {

    this.navigation.goTo('');

  }

}
