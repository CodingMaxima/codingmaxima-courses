import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchInRotatedSortedArrayComponent } from './search-in-rotated-sorted-array.component';

describe('SearchInRotatedSortedArrayComponent', () => {
  let component: SearchInRotatedSortedArrayComponent;
  let fixture: ComponentFixture<SearchInRotatedSortedArrayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SearchInRotatedSortedArrayComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchInRotatedSortedArrayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
