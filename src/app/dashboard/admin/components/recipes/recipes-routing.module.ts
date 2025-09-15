import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RecipesComponent } from './recipes.component';
import { AddEditComponent } from './components/add-edit/add-edit.component';
import { AddEditCategoriesComponent } from '../categories/components/add-edit-categories/add-edit-categories.component';

const routes: Routes = [{ path: '', component: RecipesComponent },
  { path: 'edit/:id', component: AddEditComponent },
  { path: 'add', component: AddEditComponent },
  { path: 'recipe', component: RecipesComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RecipesRoutingModule { }
