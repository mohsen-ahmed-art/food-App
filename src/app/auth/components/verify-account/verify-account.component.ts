import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-verify-account',
  templateUrl: './verify-account.component.html',
  styleUrls: ['./verify-account.component.scss']
})
export class VerifyAccountComponent {
  IsHide:boolean=true;
VerifyForm=new FormGroup({
  email:new FormControl(null),
  code:new FormControl(null)
});
constructor(private _AuthService:AuthService,private _Router:Router,private toastr: ToastrService){
}
Verify(data:FormGroup){
  console.log(data.value);
  this._AuthService.Onverify(data.value).subscribe({
    next:(res)=>{
      console.log(res);
      
    },error:(err)=>{
      console.log(err.error.message);
this.toastr.error(err.error.message,'error');
      
    },
    complete:()=>{
this._Router.navigate(['/auth/login'])
 this.toastr.success('success', ' success');
    },
  })
}
}
