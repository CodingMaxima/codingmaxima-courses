import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FindPeakElementComponent } from './find-peak-element.component';

describe('FindPeakElementComponent', () => {
  let component: FindPeakElementComponent;
  let fixture: ComponentFixture<FindPeakElementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FindPeakElementComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FindPeakElementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
