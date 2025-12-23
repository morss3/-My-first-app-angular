import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListTovar } from './list-tovar';

describe('ListTovar', () => {
  let component: ListTovar;
  let fixture: ComponentFixture<ListTovar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListTovar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListTovar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
