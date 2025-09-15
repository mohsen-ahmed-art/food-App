import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserComponent } from './user.component';
import { ProfileUserComponent } from 'src/app/shared/profile-user/profile-user.component';
import { UserRicipesComponent } from './user-ricipes/user-ricipes.component';
import { FavoriteComponent } from './favorite/favorite.component';

const routes: Routes = [{ path: '', component: UserComponent },
  {path:'profile',component:ProfileUserComponent},
  {path:'user-ricipe',component:UserRicipesComponent},
  {path:'fav',component:FavoriteComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
