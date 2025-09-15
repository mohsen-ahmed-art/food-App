import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UesrsRoutingModule } from './uesrs-routing.module';
import { UesrsComponent } from './uesrs.component';
import { SharedModule } from 'src/app/shared/shared.module';


import { DeletComponent } from './component/delet/delet.component';
import { ViweUserComponent } from './component/viwe-user/viwe-user.component';


@NgModule({
  declarations: [
    UesrsComponent,
   
    
    DeletComponent,
    ViweUserComponent
  ],
  imports: [
    CommonModule,
    UesrsRoutingModule,SharedModule,
  
  ]
})
export class UesrsModule { }
