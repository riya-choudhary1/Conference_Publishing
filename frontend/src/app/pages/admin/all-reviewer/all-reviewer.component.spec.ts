import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllReviewerComponent } from './all-reviewer.component';

describe('AllReviewerComponent', () => {
  let component: AllReviewerComponent;
  let fixture: ComponentFixture<AllReviewerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AllReviewerComponent]
    });
    fixture = TestBed.createComponent(AllReviewerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
