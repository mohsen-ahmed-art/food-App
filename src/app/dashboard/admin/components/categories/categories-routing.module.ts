import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CategoriesComponent } from './categories.component';
import { AddEditCategoriesComponent } from './components/add-edit-categories/add-edit-categories.component';

const routes: Routes = [{ path: '', component: CategoriesComponent },
 
  { path: 'edit/:id', component: AddEditCategoriesComponent },
 


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CategoriesRoutingModule { }
