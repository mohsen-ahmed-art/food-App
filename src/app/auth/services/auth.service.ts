import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private _HttpClient:HttpClient) { 
   
    if(localStorage.getItem('userToken')!==null){
      this.getProfile();
    }
  }



    Onlogin(data:any):Observable<any>{
      return this._HttpClient.post( 'Users/Login',data)
    }
    getProfile(){
      let encoded :any =localStorage.getItem('userToken');
      let decoded :any =jwtDecode(encoded)
      localStorage.setItem('role',decoded.userGroup)
      localStorage.setItem('userName',decoded.userName)
      console.log(decoded);
      
    }
      OnRegister(data:any):Observable<any>{
      return this._HttpClient.post( 'Users/Register',data)
    }
       Onverify (data:any):Observable<any>{
      return this._HttpClient.put( 'Users/verify',data)
    }
       OnReset(data:any):Observable<any>{
      return this._HttpClient.post( 'Users/Reset',data)
    }
        Onforget(data:any):Observable<any>{
      return this._HttpClient.post( 'Users/Reset/Request',data)
    }
}
