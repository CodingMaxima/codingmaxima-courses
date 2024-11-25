import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StackimplementationComponent } from './stackimplementation.component';

describe('StackimplementationComponent', () => {
  let component: StackimplementationComponent;
  let fixture: ComponentFixture<StackimplementationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StackimplementationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StackimplementationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
