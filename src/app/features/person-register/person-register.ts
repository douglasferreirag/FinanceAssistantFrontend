import {
  FormsModule,
  NgForm
} from "@angular/forms";

import {
  Component,
  EventEmitter,
  Output,
  ViewChild,
  ChangeDetectorRef
} from "@angular/core";

import {
  HttpClient,
  HttpErrorResponse
} from '@angular/common/http';

import { finalize } from 'rxjs';

import { Footer } from "../../layouts/footer/footer.js";

import { PersonRegisterHeader } from "../../layouts/headers/person-register-header/person-register-header.js";
import { NavigationService } from "../../services/NavigationService.js";
import { PersonRequest } from "../../dtos/app/requests/person-request.js";
import { PersonRegisterMainComponent } from "../../layouts/mains/person-register-body/person-register-main.js";


@Component({
  selector: 'app-person-register',
  standalone: true,

  imports: [
    FormsModule,
    Footer,
    PersonRegisterHeader,
    PersonRegisterMainComponent
  ],

  templateUrl: './person-register.html',
  styleUrls: ['./person-register.scss'],
})
export class PersonRegisterComponent {

  private readonly API_URL = 'http://localhost:8080/api/persons';

  // =====================================================
  // ESTADO DO FORMULÁRIO
  // =====================================================

  person: PersonRequest = {
    name: ''
  };

  @ViewChild(PersonRegisterMainComponent)
  categoryMain!: PersonRegisterMainComponent;

  @ViewChild('personForm')
  personForm!: NgForm;

  @Output()
  closed = new EventEmitter<void>();

  loading = false;

  errorMessage: string | null = null;

  canSubmit = false;


  constructor(
    public navigation: NavigationService,
    private readonly http: HttpClient,
    private readonly cdr: ChangeDetectorRef
  ) {}


  // =====================================================
  // CADASTRAR PESSOA
  // =====================================================

  onSubmit(): void {

    if (this.loading) {
      return;
    }

    this.errorMessage = null;

    // Validação do nome
    if (!this.person.name || this.person.name.trim() === '') {

      this.errorMessage = 'O nome não pode estar vazio.';

      return;

    }

    // Remove espaços desnecessários
    this.person.name = this.person.name.trim();

    // Monta o payload
    const personPayload: PersonRequest = {
      name: this.person.name
    };

    this.loading = true;

    this.http.post<PersonRequest>(
      `${this.API_URL}/save`,
      personPayload
    )
    .pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.markForCheck();
      })
    )
    .subscribe({

      next: (res: PersonRequest) => {

        alert(
          `✅ Pessoa cadastrada com sucesso: ${res.name || 'OK'}`
        );

        this.onClear();

      },

      error: (err: HttpErrorResponse) => {

        console.error('Erro ao cadastrar pessoa:', err);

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
          'O nome informado é inválido. Verifique os dados e tente novamente.';

      case 404:
        return backendMessage ||
          'O recurso solicitado não foi encontrado.';

      case 409:
        return backendMessage ||
          'Já existe uma pessoa cadastrada com esse nome.';

      case 429:
        return backendMessage ||
          'Muitas solicitações foram realizadas. Aguarde um momento e tente novamente.';

      case 500:
        return backendMessage ||
          'Ocorreu um erro interno no servidor ao cadastrar a pessoa.';

      case 502:
        return backendMessage ||
          'O servidor está temporariamente indisponível. Tente novamente mais tarde.';

      default:
        return backendMessage ||
          'Não foi possível cadastrar a pessoa. Tente novamente.';

    }

  }


  // =====================================================
  // LIMPAR FORMULÁRIO
  // =====================================================

  onClear(): void {

    this.person = {
      name: ''
    };

    this.errorMessage = null;

    this.cdr.markForCheck();

  }


  // =====================================================
  // NAVEGAÇÃO
  // =====================================================

  goHome(): void {

    this.navigation.goTo('');

  }

}
