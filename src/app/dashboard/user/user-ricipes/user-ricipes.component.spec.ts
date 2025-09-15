import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserRicipesComponent } from './user-ricipes.component';

describe('UserRicipesComponent', () => {
  let component: UserRicipesComponent;
  let fixture: ComponentFixture<UserRicipesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UserRicipesComponent]
    });
    fixture = TestBed.createComponent(UserRicipesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
