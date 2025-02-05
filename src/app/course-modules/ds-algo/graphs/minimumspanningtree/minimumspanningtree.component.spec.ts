import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MinimumspanningtreeComponent } from './minimumspanningtree.component';

describe('MinimumspanningtreeComponent', () => {
  let component: MinimumspanningtreeComponent;
  let fixture: ComponentFixture<MinimumspanningtreeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MinimumspanningtreeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MinimumspanningtreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
