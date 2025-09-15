import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss']
})
export class ResetPasswordComponent {

   IsHide:boolean=true;
   IsHideconfirmPassword:boolean=true;
RegisterForm=new FormGroup({
  email:new FormControl(null),
  seed:new FormControl(null),
  confirmPassword :new FormControl(null),
  password:new FormControl(null)
});
constructor(private _AuthService:AuthService,private _Router:Router,private toastr: ToastrService){
}
  register(data:FormGroup){
    this._AuthService.OnReset(data.value).subscribe({
     next:(res)=>{
      console.log(res);
         },error:(err)=>{
          console.log(err);
            let errorMessage = err?.error?.message || 'حدث خطأ ما';

  if (err?.error?.additionalInfo?.errors) {
    const errors = err.error.additionalInfo.errors;
    const firstKey = Object.keys(errors)[0];
    if (firstKey && errors[firstKey].length > 0) {
      errorMessage += `: ${errors[firstKey][0]}`;
    }
  }

  this.toastr.error(errorMessage, 'خطأ');
         },
     complete:()=>{
  this._Router.navigate(['/auth/login'])
  this.toastr.success('success', ' success');
     },
    })
};
}
