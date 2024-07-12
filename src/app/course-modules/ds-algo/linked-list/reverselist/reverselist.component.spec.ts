import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReverselistComponent } from './reverselist.component';

describe('ReverselistComponent', () => {
  let component: ReverselistComponent;
  let fixture: ComponentFixture<ReverselistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReverselistComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReverselistComponent);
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

function expect(component: ReverselistComponent) {
  throw new Error('Function not implemented.');
} 