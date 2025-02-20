import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArraytobstComponent } from './arraytobst.component';

describe('ArraytobstComponent', () => {
  let component: ArraytobstComponent;
  let fixture: ComponentFixture<ArraytobstComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ArraytobstComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArraytobstComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
