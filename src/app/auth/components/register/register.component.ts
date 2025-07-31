import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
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
   IsHideconfirmPassword:boolean=true;
RegisterForm=new FormGroup({
  email:new FormControl(null),
  userName :new FormControl(null),
  country :new FormControl(null),
  phoneNumber :new FormControl(null),
  confirmPassword :new FormControl(null),
  password:new FormControl(null)
});
constructor(private _AuthService:AuthService,private _Router:Router,private toastr: ToastrService){
}
register(data:FormGroup){
  console.log(data.value);
let myData=new FormData();
myData.append("userName",data.value.userName);
myData.append("email",data.value.email);
myData.append("country",data.value.country);
myData.append("phoneNumber",data.value.phoneNumber);
myData.append("password",data.value.password);
myData.append("confirmPassword",data.value.confirmPassword);
myData.append("profileImage",this.imgsrc);

   this._AuthService.OnRegister(myData).subscribe({
     next:(res)=>{
      console.log(res);
    },error:()=>{},
    complete:()=>{
this._Router.navigate(['/auth/verify'])
 this.toastr.success('You are now registered', ' success');
    },
   })
};
files: File[] = [];

onSelect(event:any) {
  // console.log(event);
  this.files.push(...event.addedFiles);
  console.log(this.files[0]);
  this.imgsrc=this.files[0]
}

onRemove(event:any) {
  // console.log(event);
  this.files.splice(this.files.indexOf(event), 1);
}
}
