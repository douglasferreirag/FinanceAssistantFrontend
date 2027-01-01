import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpenseDashboardSummaryMainComponent } from './expense-dashboard-summary-main.js';
import { describe, beforeEach, it, expect } from 'vitest';

describe('ExpenseDashboardSummaryMain', () => {
  let component: ExpenseDashboardSummaryMainComponent;
  let fixture: ComponentFixture<ExpenseDashboardSummaryMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseDashboardSummaryMainComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpenseDashboardSummaryMainComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
