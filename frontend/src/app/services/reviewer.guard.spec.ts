import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { reviewerGuard } from './reviewer.guard';

describe('reviewerGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => reviewerGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
