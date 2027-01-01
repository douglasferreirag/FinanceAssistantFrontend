import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeComponentMain } from './home-component-main.js';

describe('HomeComponentMain', () => {
  let component: HomeComponentMain;
  let fixture: ComponentFixture<HomeComponentMain>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponentMain],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponentMain);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
