import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.component.html',
  styleUrls: ['./forget-password.component.scss']
})
export class ForgetPasswordComponent {
  
forgetform=new FormGroup({
  email:new FormControl(null, Validators.email),
  
});
constructor(private _AuthService:AuthService,private _Router:Router,private toastr: ToastrService){
}
forget(data:FormGroup){
  this._AuthService.Onforget(data.value).subscribe({
    next:(res)=>{
      console.log(res);
    },
    error:(err)=>{
      console.log(err)
       this.toastr.error(err.error.message,'error');
    }
    ,
    complete:()=>{
      this._Router.navigate(['/auth/reset'])
      this.toastr.success(' successfully', ' success');
    }
  })
}
}
