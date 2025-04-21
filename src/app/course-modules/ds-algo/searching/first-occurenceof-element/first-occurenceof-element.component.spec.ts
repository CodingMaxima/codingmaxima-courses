import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FirstOccurenceofElementComponent } from './first-occurenceof-element.component';

describe('FirstOccurenceofElementComponent', () => {
  let component: FirstOccurenceofElementComponent;
  let fixture: ComponentFixture<FirstOccurenceofElementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FirstOccurenceofElementComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FirstOccurenceofElementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
