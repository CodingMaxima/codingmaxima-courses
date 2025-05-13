import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DijkstrasAlgoComponent } from './dijkstras-algo.component';

describe('DijkstrasAlgoComponent', () => {
  let component: DijkstrasAlgoComponent;
  let fixture: ComponentFixture<DijkstrasAlgoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DijkstrasAlgoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DijkstrasAlgoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
