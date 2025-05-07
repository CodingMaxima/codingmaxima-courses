import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatrixAdditionComponent } from './matrix-addition.component';

describe('MatrixAdditionComponent', () => {
  let component: MatrixAdditionComponent;
  let fixture: ComponentFixture<MatrixAdditionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MatrixAdditionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MatrixAdditionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
