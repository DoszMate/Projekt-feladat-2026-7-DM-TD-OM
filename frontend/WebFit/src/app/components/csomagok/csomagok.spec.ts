import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Csomagok } from './csomagok';

describe('Csomagok', () => {
  let component: Csomagok;
  let fixture: ComponentFixture<Csomagok>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Csomagok]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Csomagok);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
