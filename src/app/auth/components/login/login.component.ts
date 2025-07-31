import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ToastrService } from 'ngx-toastr';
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
constructor(private _AuthService:AuthService,private toastr: ToastrService){
}
login(data:FormGroup){
  console.log(data.value);
  this._AuthService.Onlogin(data.value).subscribe({
    next:(res)=>{
      console.log(res);
      
    },error:()=>{}
    ,complete:()=>{
       this.toastr.success('You have been logged in successfully', ' success');
    }
  })
}
}
