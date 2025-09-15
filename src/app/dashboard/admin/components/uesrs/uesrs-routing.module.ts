import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UesrsComponent } from './uesrs.component';
import { ProfileUserComponent } from 'src/app/shared/profile-user/profile-user.component';


const routes: Routes = [{ path: '', component: UesrsComponent },
 {path:'profile',component:ProfileUserComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UesrsRoutingModule { }
