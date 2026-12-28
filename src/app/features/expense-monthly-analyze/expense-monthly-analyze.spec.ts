import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExpenseMonthlyAnalyze } from './expense-monthly-analyze';

describe('ExpenseMonthlyAnalyze', () => {
  let component: ExpenseMonthlyAnalyze;
  let fixture: ComponentFixture<ExpenseMonthlyAnalyze>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseMonthlyAnalyze],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpenseMonthlyAnalyze);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
