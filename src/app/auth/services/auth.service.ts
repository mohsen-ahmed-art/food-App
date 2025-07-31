import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private _HttpClient:HttpClient) { 
  }
    Onlogin(data:any):Observable<any>{
      return this._HttpClient.post( 'Users/Login',data)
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
