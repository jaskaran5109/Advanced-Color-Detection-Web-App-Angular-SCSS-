import { TestBed } from '@angular/core/testing';

import { ColorDetection } from './color-detection';

describe('ColorDetection', () => {
  let service: ColorDetection;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ColorDetection);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
