import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DomainStatusComponent } from './domain-status.component';

describe('DomainStatusComponent', () => {
  let component: DomainStatusComponent;
  let fixture: ComponentFixture<DomainStatusComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DomainStatusComponent]
    });
    fixture = TestBed.createComponent(DomainStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
