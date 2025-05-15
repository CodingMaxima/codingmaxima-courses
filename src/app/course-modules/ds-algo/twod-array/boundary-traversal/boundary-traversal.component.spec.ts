import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoundaryTraversalComponent } from './boundary-traversal.component';

describe('BoundaryTraversalComponent', () => {
  let component: BoundaryTraversalComponent;
  let fixture: ComponentFixture<BoundaryTraversalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BoundaryTraversalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BoundaryTraversalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
