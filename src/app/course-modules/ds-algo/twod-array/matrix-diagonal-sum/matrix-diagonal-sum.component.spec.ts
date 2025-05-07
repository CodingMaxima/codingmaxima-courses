import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatrixDiagonalSumComponent } from './matrix-diagonal-sum.component';

describe('MatrixDiagonalSumComponent', () => {
  let component: MatrixDiagonalSumComponent;
  let fixture: ComponentFixture<MatrixDiagonalSumComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MatrixDiagonalSumComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MatrixDiagonalSumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
