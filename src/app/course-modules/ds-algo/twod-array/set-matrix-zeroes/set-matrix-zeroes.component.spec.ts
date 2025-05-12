import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetMatrixZeroesComponent } from './set-matrix-zeroes.component';

describe('SetMatrixZeroesComponent', () => {
  let component: SetMatrixZeroesComponent;
  let fixture: ComponentFixture<SetMatrixZeroesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SetMatrixZeroesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SetMatrixZeroesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
