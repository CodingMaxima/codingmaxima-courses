import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IdentityMatrixComponent } from './identity-matrix.component';

describe('IdentityMatrixComponent', () => {
  let component: IdentityMatrixComponent;
  let fixture: ComponentFixture<IdentityMatrixComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IdentityMatrixComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IdentityMatrixComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
