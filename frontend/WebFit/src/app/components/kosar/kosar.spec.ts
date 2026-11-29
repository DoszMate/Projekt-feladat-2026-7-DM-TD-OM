import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Kosar } from './kosar';

describe('Kosar', () => {
  let component: Kosar;
  let fixture: ComponentFixture<Kosar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Kosar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Kosar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
