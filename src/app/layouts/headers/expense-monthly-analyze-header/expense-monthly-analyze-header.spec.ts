import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExpenseMonthlyAnalyzeHeader } from './expense-monthly-analyze-header';

describe('ExpenseMonthlyAnalyzeHeader', () => {
  let component: ExpenseMonthlyAnalyzeHeader;
  let fixture: ComponentFixture<ExpenseMonthlyAnalyzeHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseMonthlyAnalyzeHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpenseMonthlyAnalyzeHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
