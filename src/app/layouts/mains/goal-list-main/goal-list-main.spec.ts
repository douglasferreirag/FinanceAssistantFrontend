import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GoalListMain } from './goal-list-main.js';

describe('GoalListMain', () => {
  let component: GoalListMain;
  let fixture: ComponentFixture<GoalListMain>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GoalListMain],
    }).compileComponents();

    fixture = TestBed.createComponent(GoalListMain);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
