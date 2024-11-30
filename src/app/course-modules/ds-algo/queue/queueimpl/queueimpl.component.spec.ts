import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QueueimplComponent } from './queueimpl.component';

describe('QueueimplComponent', () => {
  let component: QueueimplComponent;
  let fixture: ComponentFixture<QueueimplComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QueueimplComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QueueimplComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
