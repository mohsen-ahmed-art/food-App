import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
Router
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  IsHide:boolean=true;
  imgsrc:any;
  files: File[] = [];
  IsHideconfirmPassword:boolean=true;
  _AuthService = inject(AuthService)
  RegisterForm=new FormGroup({
  email:new FormControl(null, Validators.email),
  userName :new FormControl(null),
  country :new FormControl(null),
  phoneNumber :new FormControl(null, Validators.maxLength(11)),
  confirmPassword :new FormControl(null),
  password:new FormControl(null)
});

constructor(private _Router:Router,private toastr: ToastrService){}
register(data:FormGroup){
  console.log(data.value);
let myData=new FormData();
myData.append("userName", data.value.userName);
myData.append("email",data.value.email);
myData.append("country",data.value.country);
myData.append("phoneNumber",data.value.phoneNumber);
myData.append("password",data.value.password);
myData.append("confirmPassword",data.value.confirmPassword);
myData.append("profileImage",this.imgsrc);

   this._AuthService.OnRegister(myData).subscribe({
     next:(res)=>{
      console.log(res);
    },
    error:(err)=>{
      console.error(err)
      
  let errorMessage = err?.error?.message || 'حدث خطأ ما';

  if (err?.error?.additionalInfo?.errors) {
    const errors = err.error.additionalInfo.errors;
    const firstKey = Object.keys(errors)[0];
    if (firstKey && errors[firstKey].length > 0) {
      errorMessage += `: ${errors[firstKey][0]}`;
    }
  }

  this.toastr.error(errorMessage, 'خطأ');
  // في حالة وجود تفاصيل إضافية

    },
    complete:()=>{
      this._Router.navigate(['/auth/verify'])
      this.toastr.success('You are now registered', ' success');
    },
   })
};


onSelect(event:any) {

  this.files.push(...event.addedFiles);
  console.log(this.files[0]);
  this.imgsrc=this.files[0]
}


onRemove(event:any) {

  this.files.splice(this.files.indexOf(event), 1);
}
}
