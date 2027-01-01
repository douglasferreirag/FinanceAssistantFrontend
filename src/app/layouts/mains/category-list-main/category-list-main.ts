import { Component, Input } from '@angular/core';
import { Category } from '../../../models/category.model.js';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-category-list-main',
  imports: [CommonModule,
            MatCardModule,
            MatTableModule],
  templateUrl: './category-list-main.html',
  styleUrl: './category-list-main.scss',
})
export class CategoryListMainComponent {

  @Input() categories: Category[] = [];

}
