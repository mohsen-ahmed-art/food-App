import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CategoriesRoutingModule } from './categories-routing.module';
import { CategoriesComponent } from './categories.component';
import { AddEditCategoriesComponent } from './components/add-edit-categories/add-edit-categories.component';
import { SharedModule } from 'src/app/shared/shared.module';
import {
  MatDialog,
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogModule,
} from '@angular/material/dialog';
import {MatIconModule} from '@angular/material/icon';
import {MatMenuModule} from '@angular/material/menu';

import { NgIf } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { DeletcategoriesComponent } from './components/deletcategories/deletcategories.component';

@NgModule({
  declarations: [CategoriesComponent, AddEditCategoriesComponent, DeletcategoriesComponent],
  imports: [
    CommonModule,
    CategoriesRoutingModule,
    SharedModule,
    MatMenuModule,
   MatIconModule,
    MatDialogModule,
    NgIf,
    MatButtonModule,
    FormsModule,
    MatInputModule,
    MatFormFieldModule 
  ],
})
export class CategoriesModule {}
