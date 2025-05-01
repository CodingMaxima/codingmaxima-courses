import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfiniteSortedArrayComponent } from './infinite-sorted-array.component';

describe('InfiniteSortedArrayComponent', () => {
  let component: InfiniteSortedArrayComponent;
  let fixture: ComponentFixture<InfiniteSortedArrayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InfiniteSortedArrayComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InfiniteSortedArrayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
