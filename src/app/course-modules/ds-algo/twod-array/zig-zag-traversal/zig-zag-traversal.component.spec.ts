import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZigZagTraversalComponent } from './zig-zag-traversal.component';

describe('ZigZagTraversalComponent', () => {
  let component: ZigZagTraversalComponent;
  let fixture: ComponentFixture<ZigZagTraversalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ZigZagTraversalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ZigZagTraversalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
