import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.component.html',
  styleUrls: ['./forget-password.component.scss']
})
export class ForgetPasswordComponent {
  
forgetform=new FormGroup({
  email:new FormControl(null),
  
});
constructor(private _AuthService:AuthService,private _Router:Router){
}
forget(data:FormGroup){
  console.log(data.value);
  this._AuthService.Onforget(data.value).subscribe({
    next:(res)=>{
      console.log(res);
      
    },error:()=>{}
    ,complete:()=>{
      this._Router.navigate(['/auth/reset'])
    }
  })
}
}
