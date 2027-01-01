
import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';

import { Footer } from '../../layouts/footer/footer.js';
import { NavigationService } from '../../services/NavigationService.js';

import { CategoryListHeader } from '../../layouts/headers/category-list-header/category-list-header.js';


import { CategoryResponse } from '../../dtos/app/responses/category-response.js';


import { CategoryLoadException } from '../../exceptions/features/category/category-load.exception.js';
import { ErrorHandlerService } from '../../exceptions/services/error-handler.service.js';
import { CategoryListMainComponent } from '../../layouts/mains/category-list-main/category-list-main.js';

@Component({
    selector: 'app-category-list',
    imports: [Footer, CategoryListHeader, CategoryListMainComponent],
    templateUrl: './category-list.html',
    styleUrl: './category-list.scss',
})
export class CategoryListComponent {

    categories: CategoryResponse[] = [];

    loading = false;

    errorMessage: string | null = null;

    constructor(
        private http: HttpClient,
        public navigation: NavigationService,
        private errorHandler: ErrorHandlerService
    ) {}

    loadCategories(): void {

        this.loading = true;
        this.errorMessage = null;

        this.http.get<CategoryResponse[]>(
            'http://localhost:8080/api/categories/findAll'
        )
        .pipe(
            finalize(() => {
                this.loading = false;
            })
        )
        .subscribe({

            next: (response) => {

                this.categories = [...response];

            },

            error: (error) => {

                const categoryException = new CategoryLoadException();

                const exception = this.errorHandler.handleError(
                    error instanceof Error
                        ? categoryException
                        : categoryException
                );

                this.errorMessage = exception.message;

                this.categories = [];

                console.error('Erro ao carregar categorias:', {
                    operation: categoryException.message,
                    cause: error
                });

            }

        });

    }

    onRenderCategories(): void {
        this.loadCategories();
    }

    goHome(): void {
        this.navigation.goTo('');
    }

}

