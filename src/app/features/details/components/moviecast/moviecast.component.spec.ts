import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoviecastComponent } from './moviecast.component';

describe('MoviecastComponent', () => {
  let component: MoviecastComponent;
  let fixture: ComponentFixture<MoviecastComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoviecastComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MoviecastComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
