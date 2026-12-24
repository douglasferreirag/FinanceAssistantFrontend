import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild
} from '@angular/core';

import {
  FormsModule,
  NgForm
} from '@angular/forms';

import { CommonModule } from '@angular/common';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { CategoryRequest } from '../../../dtos/app/requests/category-request.js';

@Component({
  selector: 'app-category-register-body',
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './category-register-body.html',
  styleUrl: './category-register-body.scss',
})
export class CategoryRegisterBodyComponent {

  // =========================================
  // DADOS RECEBIDOS DO COMPONENTE PAI
  // =========================================

  @Input() category!: CategoryRequest;

  // =========================================
  // EVENTOS ENVIADOS AO COMPONENTE PAI
  // =========================================

  @Output() submit = new EventEmitter<CategoryRequest>();

  @Output() clear = new EventEmitter<void>();

  // =========================================
  // REFERÊNCIA AO FORMULÁRIO
  // =========================================

  @ViewChild('categoryForm') categoryForm!: NgForm;

  // =========================================
  // ENVIO DO FORMULÁRIO
  // =========================================

  onSubmit(form: NgForm): void {

    if (form.invalid) {

      form.control.markAllAsTouched();

      return;

    }

    this.submit.emit(this.category);

  }

  // =========================================
  // LIMPAR FORMULÁRIO
  // =========================================

  onClear(): void {

    this.clear.emit();

  }

}
