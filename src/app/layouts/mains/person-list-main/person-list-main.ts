import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { PersonResponse } from '../../../dtos/app/responses/person-response.js';

@Component({
  selector: 'app-person-list-main',
  imports: [CommonModule, MatCardModule, MatTableModule],
  templateUrl: './person-list-main.html',
  styleUrl: './person-list-main.scss',
})
export class PersonListMainComponent {
  @Input() persons: PersonResponse[] = [];
}
