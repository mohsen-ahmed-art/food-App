import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeletRespiceComponent } from './delet-respice.component';

describe('DeletRespiceComponent', () => {
  let component: DeletRespiceComponent;
  let fixture: ComponentFixture<DeletRespiceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeletRespiceComponent]
    });
    fixture = TestBed.createComponent(DeletRespiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
