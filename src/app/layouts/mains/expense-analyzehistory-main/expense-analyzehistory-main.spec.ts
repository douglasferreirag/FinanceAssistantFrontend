import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExpenseAnalyzeHistoryMainComponent } from './expense-analyzehistory-main.component.js';




describe('ExpenseAnalyzeHistoryMainComponent', () => {
  let component: ExpenseAnalyzeHistoryMainComponent;
  let fixture: ComponentFixture<ExpenseAnalyzeHistoryMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseAnalyzeHistoryMainComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpenseAnalyzeHistoryMainComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
