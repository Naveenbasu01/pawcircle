import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmoebaLoad } from './amoeba-load';

describe('AmoebaLoad', () => {
  let component: AmoebaLoad;
  let fixture: ComponentFixture<AmoebaLoad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AmoebaLoad]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AmoebaLoad);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
