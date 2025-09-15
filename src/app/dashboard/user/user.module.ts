import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoutingModule } from './user-routing.module';
import { UserComponent } from './user.component';
import { UserRicipesComponent } from './user-ricipes/user-ricipes.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { ViewUserComponent } from './component/view-user/view-user.component';
import { FavoriteComponent } from './favorite/favorite.component';




@NgModule({
  declarations: [
    UserComponent,
    UserRicipesComponent,
    ViewUserComponent,
    FavoriteComponent
  ],
  imports: [
    CommonModule,
    UserRoutingModule,
    SharedModule
  ]
})
export class UserModule { }
