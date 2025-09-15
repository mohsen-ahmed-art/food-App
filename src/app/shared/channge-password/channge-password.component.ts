import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { SharedServicesService } from '../services/shared-services.service';

@Component({
  selector: 'app-channge-password',
  templateUrl: './channge-password.component.html',
  styleUrls: ['./channge-password.component.scss'],
})
export class ChanngePasswordComponent {
  IsHide: boolean = true;
  IsHide2: boolean = true;
  IsHideconfirmPassword: boolean = true;
  channgPasseorderForm = new FormGroup({
    oldPassword: new FormControl(null),
    newPassword: new FormControl(null),
    confirmNewPassword: new FormControl(null),
  });
  constructor(
    private _Router: Router,
    private toastr: ToastrService,
      private _SharedServicesService: SharedServicesService,
  ) {}
  changePassword(data: FormGroup) {
    this._SharedServicesService.changePsswordUser(data.value).subscribe({
next:(res)=>{
  console.log(res);
  
},error:()=>{},complete:()=>{
 this.toastr.success('success', ' success');this.toastr
}

    })
  }
}
