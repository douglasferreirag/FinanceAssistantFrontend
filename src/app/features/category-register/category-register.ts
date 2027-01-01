import { Component, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';

import { NavigationService } from '../../services/NavigationService.js';

import { Footer } from '../../layouts/footer/footer.js';

import { CategoryRegisterHeader } from '../../layouts/headers/category-register-header/category-register-header.js';

import { CategoryRequest } from '../../dtos/app/requests/category-request.js';

import { CategorySaveException } from '../../exceptions/features/category/category-save.exception.js';
import { ErrorHandlerService } from '../../exceptions/services/error-handler.service.js';
import { CategoryRegisterMainComponent } from '../../layouts/mains/category-register-main/category-register-main.js';

@Component({
    selector: 'app-category-form',
    standalone: true,
    imports: [
        Footer,
        CategoryRegisterMainComponent,
        CategoryRegisterHeader
    ],
    templateUrl: './category-register.html',
    styleUrls: ['./category-register.scss']
})
export class CategoryRegisterComponent {

    category: CategoryRequest = {
        name: ''
    };

    loading = false;

    errorMessage: string | null = null;

    successMessage: string | null = null;

    @ViewChild(CategoryRegisterMainComponent)
    categoryMain!: CategoryRegisterMainComponent;

    constructor(
        private http: HttpClient,
        public navigation: NavigationService,
        private errorHandler: ErrorHandlerService
    ) {}

    // =========================================
    // CADASTRAR CATEGORIA
    // =========================================

    onSubmit(category: CategoryRequest = this.category): void {

        if (this.loading) {
            return;
        }

        this.errorMessage = null;
        this.successMessage = null;

        const categoryName = category.name?.trim();

        if (!categoryName) {
            this.errorMessage = 'O nome da categoria não pode estar vazio.';
            return;
        }

        const categoryRequest: CategoryRequest = {
            name: categoryName
        };

        this.loading = true;

        this.http.post<CategoryRequest>(
            'http://localhost:8080/api/categories/save',
            categoryRequest
        )
        .pipe(
            finalize(() => {
                this.loading = false;
            })
        )
        .subscribe({

            next: (response) => {

                this.successMessage =
                    `Categoria cadastrada com sucesso: ${response.name}`;

                this.category = {
                    name: ''
                };

                this.categoryMain?.categoryForm?.resetForm(this.category);

            },

            error: (error) => {

                const exception = this.errorHandler.handleError(
                    new CategorySaveException(error)
                );

                this.errorMessage = exception.message;

                console.error('Erro ao cadastrar categoria:', exception);

            }

        });

    }

    // =========================================
    // LIMPAR FORMULÁRIO
    // =========================================

    onClear(): void {

        this.category = {
            name: ''
        };

        this.errorMessage = null;
        this.successMessage = null;

        this.categoryMain?.categoryForm?.resetForm(this.category);

    }

    // =========================================
    // NAVEGAÇÃO
    // =========================================

    goHome(): void {
        this.navigation.goTo('');
    }

}
