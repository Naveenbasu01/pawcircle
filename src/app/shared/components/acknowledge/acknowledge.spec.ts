import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Acknowledge } from './acknowledge';

describe('Acknowledge', () => {
  let component: Acknowledge;
  let fixture: ComponentFixture<Acknowledge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Acknowledge]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Acknowledge);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
