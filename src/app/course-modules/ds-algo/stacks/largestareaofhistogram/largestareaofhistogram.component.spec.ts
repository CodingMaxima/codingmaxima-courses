import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LargestAreaOfHistogramComponent } from './largestareaofhistogram.component';

describe('LargestAreaOfHistogramComponent', () => {
  let component: LargestAreaOfHistogramComponent;
  let fixture: ComponentFixture<LargestAreaOfHistogramComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LargestAreaOfHistogramComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LargestAreaOfHistogramComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
