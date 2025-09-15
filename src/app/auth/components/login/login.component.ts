import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  IsHide:boolean=true;
  loginForm=new FormGroup({
  email:new FormControl(null),
  password:new FormControl(null)
});
constructor(private _AuthService:AuthService,private toastr: ToastrService,private _Router:Router){}
login(data:FormGroup){
    
  this._AuthService.Onlogin(data.value).subscribe({
    next:(res)=>{
       console.log(res);
       localStorage.setItem('userToken',res.token)
       this._AuthService.getProfile();
    },
    error:(err)=>{
      console.log(err);
       this.toastr.error(err.error.message,'error');
    },
    complete:()=>{
       this._Router.navigate(['/dashboard'])
       this.toastr.success('You have been logged in successfully', ' success');
    }
    })
  }
}
