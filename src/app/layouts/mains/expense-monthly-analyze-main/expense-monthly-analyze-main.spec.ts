import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExpenseMonthlyAnalyzeBody } from './expense-monthly-analyze-body.js';

describe('ExpenseMonthlyAnalyzeBody', () => {
  let component: ExpenseMonthlyAnalyzeBody;
  let fixture: ComponentFixture<ExpenseMonthlyAnalyzeBody>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseMonthlyAnalyzeBody],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpenseMonthlyAnalyzeBody);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
