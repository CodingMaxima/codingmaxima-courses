import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SortedlistComponent } from './sortedlist.component';

describe('SortedlistComponent', () => {
  let component: SortedlistComponent;
  let fixture: ComponentFixture<SortedlistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SortedlistComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SortedlistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy(

    );
  }
  );
});
function beforeEach(arg0: () => Promise<void>) {
  throw new Error('Function not implemented.');
}

function expect(component: SortedlistComponent) {
  throw new Error('Function not implemented.');
} 