import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Velemenyek } from './velemenyek';

describe('Velemenyek', () => {
  let component: Velemenyek;
  let fixture: ComponentFixture<Velemenyek>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Velemenyek]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Velemenyek);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
