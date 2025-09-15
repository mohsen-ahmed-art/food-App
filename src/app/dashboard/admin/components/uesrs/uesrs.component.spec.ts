import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UesrsComponent } from './uesrs.component';

describe('UesrsComponent', () => {
  let component: UesrsComponent;
  let fixture: ComponentFixture<UesrsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UesrsComponent]
    });
    fixture = TestBed.createComponent(UesrsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
