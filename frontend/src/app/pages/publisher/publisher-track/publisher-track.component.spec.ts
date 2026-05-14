import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublisherTrackComponent } from './publisher-track.component';

describe('PublisherTrackComponent', () => {
  let component: PublisherTrackComponent;
  let fixture: ComponentFixture<PublisherTrackComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PublisherTrackComponent]
    });
    fixture = TestBed.createComponent(PublisherTrackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
