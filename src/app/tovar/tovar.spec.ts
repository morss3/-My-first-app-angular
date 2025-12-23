import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tovar } from './tovar';

describe('Tovar', () => {
  let component: Tovar;
  let fixture: ComponentFixture<Tovar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tovar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Tovar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
