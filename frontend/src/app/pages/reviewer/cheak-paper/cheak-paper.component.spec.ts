import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheakPaperComponent } from './cheak-paper.component';

describe('CheakPaperComponent', () => {
  let component: CheakPaperComponent;
  let fixture: ComponentFixture<CheakPaperComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CheakPaperComponent]
    });
    fixture = TestBed.createComponent(CheakPaperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
