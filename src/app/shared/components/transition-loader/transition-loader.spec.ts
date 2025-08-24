import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransitionLoader } from './transition-loader';

describe('TransitionLoader', () => {
  let component: TransitionLoader;
  let fixture: ComponentFixture<TransitionLoader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransitionLoader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TransitionLoader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
