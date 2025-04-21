import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MinEleInRotatedSortedArrayComponent } from './min-ele-in-rotated-sorted-array.component';

describe('MinEleInRotatedSortedArrayComponent', () => {
  let component: MinEleInRotatedSortedArrayComponent;
  let fixture: ComponentFixture<MinEleInRotatedSortedArrayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MinEleInRotatedSortedArrayComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MinEleInRotatedSortedArrayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
