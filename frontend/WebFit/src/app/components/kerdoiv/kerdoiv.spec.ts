import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Kerdoiv } from './kerdoiv';

describe('Kerdoiv', () => {
  let component: Kerdoiv;
  let fixture: ComponentFixture<Kerdoiv>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Kerdoiv]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Kerdoiv);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
