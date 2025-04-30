import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NumberOfOccurenceComponent } from './number-of-occurence.component';

describe('NumberOfOccurenceComponent', () => {
  let component: NumberOfOccurenceComponent;
  let fixture: ComponentFixture<NumberOfOccurenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NumberOfOccurenceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NumberOfOccurenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
