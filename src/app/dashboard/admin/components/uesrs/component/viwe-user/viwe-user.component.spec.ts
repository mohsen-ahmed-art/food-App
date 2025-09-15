import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViweUserComponent } from './viwe-user.component';

describe('ViweUserComponent', () => {
  let component: ViweUserComponent;
  let fixture: ComponentFixture<ViweUserComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ViweUserComponent]
    });
    fixture = TestBed.createComponent(ViweUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
