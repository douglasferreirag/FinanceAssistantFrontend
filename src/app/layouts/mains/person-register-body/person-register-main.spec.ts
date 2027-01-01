import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonRegisterMainComponent } from './person-register-main.js';

describe('PersonRegisterMainComponent', () => {
  let component: PersonRegisterMainComponent;
  let fixture: ComponentFixture<PersonRegisterMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonRegisterMainComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PersonRegisterMainComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
