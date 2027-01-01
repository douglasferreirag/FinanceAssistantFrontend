import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonListMainComponent } from './person-list-main.js';

describe('PersonListMain', () => {
  let component: PersonListMainComponent;
  let fixture: ComponentFixture<PersonListMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonListMainComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PersonListMainComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
