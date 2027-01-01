import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { DashBoardSummaryResponse } from '../../../dtos/app/responses/dashboardsummary-response.js';

@Component({
  selector: 'app-expense-dashboard-summary-main',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './expense-dashboard-summary-main.html',
  styleUrls: ['./expense-dashboard-summary-main.scss']
})
export class ExpenseDashboardSummaryMainComponent {
  @Output() canvasReady = new EventEmitter<string>();

  @Input()
  dashboard!: DashBoardSummaryResponse;

  @Input()
  dashboardData: DashBoardSummaryResponse[] = [];


  ngAfterViewInit() {
    // Assim que o main renderiza, avisamos o pai que o canvas está pronto
    this.canvasReady.emit('dashboardChart');
  }
}
