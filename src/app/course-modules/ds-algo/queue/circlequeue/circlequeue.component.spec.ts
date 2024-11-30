import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CirclequeueComponent } from './circlequeue.component';

describe('CirclequeueComponent', () => {
  let component: CirclequeueComponent;
  let fixture: ComponentFixture<CirclequeueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CirclequeueComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CirclequeueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
