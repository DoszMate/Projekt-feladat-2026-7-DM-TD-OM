import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Rendeleseim } from './rendeleseim';

describe('Rendeleseim', () => {
  let component: Rendeleseim;
  let fixture: ComponentFixture<Rendeleseim>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Rendeleseim]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Rendeleseim);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
