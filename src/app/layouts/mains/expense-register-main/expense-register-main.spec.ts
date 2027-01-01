import { ComponentFixture, TestBed } from '@angular/core/testing';

import {ExpenseRegisterMainComponent } from './expense-register-main.js';

describe('ExpenseRegisterMain', () => {
  let component: ExpenseRegisterMainComponent;
  let fixture: ComponentFixture<ExpenseRegisterMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseRegisterMainComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpenseRegisterMainComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
