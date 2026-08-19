import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimilermoviesComponent } from './similermovies.component';

describe('SimilermoviesComponent', () => {
  let component: SimilermoviesComponent;
  let fixture: ComponentFixture<SimilermoviesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimilermoviesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SimilermoviesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
