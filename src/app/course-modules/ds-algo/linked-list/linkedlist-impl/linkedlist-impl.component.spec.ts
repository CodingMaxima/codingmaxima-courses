import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LinkedlistImplComponent } from './linkedlist-impl.component';

describe('LinkedlistImplComponent', () => {
  let component: LinkedlistImplComponent;
  let fixture: ComponentFixture<LinkedlistImplComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LinkedlistImplComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LinkedlistImplComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
