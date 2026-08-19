import { TestBed } from '@angular/core/testing';

import { MoviecastService } from './moviecast.service';

describe('MoviecastService', () => {
  let service: MoviecastService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MoviecastService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
