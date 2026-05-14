import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignupReviewerComponent } from './signup-reviewer.component';

describe('SignupReviewerComponent', () => {
  let component: SignupReviewerComponent;
  let fixture: ComponentFixture<SignupReviewerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SignupReviewerComponent]
    });
    fixture = TestBed.createComponent(SignupReviewerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
