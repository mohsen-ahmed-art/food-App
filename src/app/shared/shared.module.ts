import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { SidebarComponent } from './sidebar/sidebar.component';
import { NavbarComponent } from './navbar/navbar.component';
import { HomeComponent } from './home/home.component';
import { RouterModule } from '@angular/router';
import { DeletComponent } from './delet/delet.component';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import { NgxDropzoneModule } from 'ngx-dropzone';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatIconModule} from '@angular/material/icon';
import {MatMenuModule} from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';

import {MatCardModule} from '@angular/material/card';
import {
  MatDialog,
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogModule,
} from '@angular/material/dialog';
import { ChanngePasswordComponent } from './channge-password/channge-password.component';


@NgModule({
  declarations: [
    SidebarComponent,
    NavbarComponent,
    HomeComponent,
    DeletComponent,
    ChanngePasswordComponent
   
   
  ],
  imports: [
    CommonModule,
    MatIconModule,
    MatMenuModule,
    ReactiveFormsModule,
    HttpClientModule,
    RouterModule,
    FormsModule,
    MatPaginatorModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatCheckboxModule,
    NgxDropzoneModule,MatButtonModule,MatDialogModule,MatCardModule
  ],
  exports: [
    ReactiveFormsModule,
    MatButtonModule,MatDialogModule,
    HttpClientModule,
    SidebarComponent,
    NavbarComponent,
    RouterModule,
    FormsModule,
    MatPaginatorModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule
    ,MatCheckboxModule,
    NgxDropzoneModule,
     MatIconModule,
    MatMenuModule,
    MatCardModule
  ],
})
export class SharedModule {}
