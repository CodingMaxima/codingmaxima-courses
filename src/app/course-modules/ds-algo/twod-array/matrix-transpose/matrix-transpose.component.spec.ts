import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatrixTransposeComponent } from './matrix-transpose.component';

describe('MatrixTransposeComponent', () => {
  let component: MatrixTransposeComponent;
  let fixture: ComponentFixture<MatrixTransposeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MatrixTransposeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MatrixTransposeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
