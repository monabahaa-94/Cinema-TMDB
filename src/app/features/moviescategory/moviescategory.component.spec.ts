import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoviescategoryComponent } from './moviescategory.component';

describe('MoviescategoryComponent', () => {
  let component: MoviescategoryComponent;
  let fixture: ComponentFixture<MoviescategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoviescategoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MoviescategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
