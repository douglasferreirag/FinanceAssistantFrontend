import {
  Component,
  Output,
  EventEmitter,
  ViewChild,
  ChangeDetectorRef
} from '@angular/core';

import {
  FormsModule,
  NgForm
} from '@angular/forms';

import {
  HttpClient,
  HttpErrorResponse
} from '@angular/common/http';

import { finalize } from 'rxjs';

import { NavigationService } from '../../services/NavigationService.js';

import { Footer } from "../../layouts/footer/footer.js";

import { GoalRegisterMainComponent } from "../../layouts/mains/goal-register-main/goal-register-main.js";

import { GoalRegisterHeaderComponent } from "../../layouts/headers/goal-register-header/goal-register-header.js";

import { GoalRequest } from '../../dtos/app/requests/goal-request.js';

import { GoalResponse } from '../../dtos/app/responses/goal-response.js';


@Component({
  selector: 'app-goal-form',
  standalone: true,

  imports: [
    FormsModule,
    Footer,
    GoalRegisterMainComponent,
    GoalRegisterHeaderComponent
  ],

  templateUrl: './goal-register.component.html',
  styleUrls: ['./goal-register.component.scss']
})
export class GoalRegisterComponent {

  private readonly API_URL = 'http://localhost:8080/api/goals';

  @ViewChild(GoalRegisterMainComponent)
  goalmain!: GoalRegisterMainComponent;

  @ViewChild('goalForm')
  goalForm!: NgForm;

  @Output()
  closed = new EventEmitter<void>();

  goal: GoalRequest = {
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    ceiling: 0
  };

  loading = false;

  errorMessage: string | null = null;


  constructor(
    private http: HttpClient,
    public navigation: NavigationService,
    private cdr: ChangeDetectorRef
  ) {}


  // =====================================================
  // CADASTRAR META
  // =====================================================

  onSubmit(): void {

    if (this.loading) {
      return;
    }

    this.errorMessage = null;

    // Validação dos campos
    if (
      !Number.isInteger(this.goal.month) ||
      this.goal.month < 1 ||
      this.goal.month > 12
    ) {
      this.errorMessage = 'Selecione um mês válido.';
      return;
    }

    if (
      !Number.isInteger(this.goal.year) ||
      this.goal.year < 2000
    ) {
      this.errorMessage = 'Informe um ano válido.';
      return;
    }

    if (
      !Number.isFinite(this.goal.ceiling) ||
      this.goal.ceiling <= 0
    ) {
      this.errorMessage = 'O teto da meta deve ser maior que zero.';
      return;
    }

    const goalPayload: GoalRequest = {
      month: this.goal.month,
      year: this.goal.year,
      ceiling: this.goal.ceiling
    };

    this.loading = true;

    this.http.post<GoalResponse>(
      `${this.API_URL}/save`,
      goalPayload
    )
    .pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.markForCheck();
      })
    )
    .subscribe({

      next: (res: GoalResponse) => {

        alert(
          `✅ Meta cadastrada com sucesso: mês ${res.month}/${res.year}, teto ${res.ceiling}`
        );

        this.onClear();

      },

      error: (err: HttpErrorResponse) => {

        console.error('Erro ao cadastrar meta:', err);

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
          'Os dados informados são inválidos. Verifique os campos e tente novamente.';

      case 404:
        return backendMessage ||
          'O recurso solicitado não foi encontrado.';

      case 409:
        return backendMessage ||
          'Já existe uma meta cadastrada para esse período.';

      case 429:
        return backendMessage ||
          'Muitas solicitações foram realizadas. Aguarde um momento e tente novamente.';

      case 500:
        return backendMessage ||
          'Ocorreu um erro interno no servidor ao cadastrar a meta.';

      case 502:
        return backendMessage ||
          'O servidor está temporariamente indisponível. Tente novamente mais tarde.';

      default:
        return backendMessage ||
          'Não foi possível cadastrar a meta. Tente novamente.';
    }

  }


  // =====================================================
  // LIMPAR FORMULÁRIO
  // =====================================================

  onClear(): void {

    if (this.goalmain?.goalForm) {

      this.goalmain.onClear(this.goalmain.goalForm);

    }

    this.goal = {
      month: new Date().getMonth() + 1,
      year: new Date().getFullYear(),
      ceiling: 0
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
