import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChanngePasswordComponent } from './channge-password.component';

describe('ChanngePasswordComponent', () => {
  let component: ChanngePasswordComponent;
  let fixture: ComponentFixture<ChanngePasswordComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ChanngePasswordComponent]
    });
    fixture = TestBed.createComponent(ChanngePasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
