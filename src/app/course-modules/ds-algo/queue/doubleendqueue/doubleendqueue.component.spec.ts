import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoubleendqueueComponent } from './doubleendqueue.component';

describe('DoubleendqueueComponent', () => {
  let component: DoubleendqueueComponent;
  let fixture: ComponentFixture<DoubleendqueueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DoubleendqueueComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoubleendqueueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
