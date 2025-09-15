import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeletcategoriesComponent } from './deletcategories.component';

describe('DeletcategoriesComponent', () => {
  let component: DeletcategoriesComponent;
  let fixture: ComponentFixture<DeletcategoriesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeletcategoriesComponent]
    });
    fixture = TestBed.createComponent(DeletcategoriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
