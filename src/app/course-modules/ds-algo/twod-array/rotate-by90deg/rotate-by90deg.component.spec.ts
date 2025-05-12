import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RotateBy90degComponent } from './rotate-by90deg.component';

describe('RotateBy90degComponent', () => {
  let component: RotateBy90degComponent;
  let fixture: ComponentFixture<RotateBy90degComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RotateBy90degComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RotateBy90degComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
