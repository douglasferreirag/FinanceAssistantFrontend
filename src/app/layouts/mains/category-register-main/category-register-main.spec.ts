import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoryRegisterMainComponent } from './category-register-main.js';

describe('CategoryRegisterMain', () => {
  let component: CategoryRegisterMainComponent;
  let fixture: ComponentFixture<CategoryRegisterMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryRegisterMainComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CategoryRegisterMainComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
