import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GoalRegisterMainComponent } from './goal-register-main.js';

describe('GoalRegisterMain', () => {
  let component: GoalRegisterMainComponent;
  let fixture: ComponentFixture<GoalRegisterMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GoalRegisterMainComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GoalRegisterMainComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
