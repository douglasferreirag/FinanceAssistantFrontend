import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { GoalResponse } from '../../../dtos/app/responses/goal-response.js';
@Component({
  selector: 'app-goal-list-main',
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule
  ],
  templateUrl: './goal-list-main.html',
  styleUrl: './goal-list-main.scss',
})
export class GoalListMain {

  @Input() goals: GoalResponse[] = [];
  displayedColumns: string[] = ['month', 'year', 'ceiling'];

}
