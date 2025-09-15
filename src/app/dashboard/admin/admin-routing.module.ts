import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin.component';
import { ProfileUserComponent } from 'src/app/shared/profile-user/profile-user.component';

const routes: Routes = [
  { path: '', component: AdminComponent },
   {path:'profile',component:ProfileUserComponent},
  {
    path: 'categories',
    loadChildren: () =>
      import('./components/categories/categories.module').then(
        (m) => m.CategoriesModule
      ),
  },
  {
    path: 'recipes',
    loadChildren: () =>
      import('./components/recipes/recipes.module').then(
        (m) => m.RecipesModule
      ),
  },
  { path: 'users', loadChildren: () => import('./components/uesrs/uesrs.module').then(m => m.UesrsModule) },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
