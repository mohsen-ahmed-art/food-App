import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedServicesService {

  constructor(private _HttpClient:HttpClient) { }
      GetProfilUser():Observable<any>{
    return this._HttpClient.get('Users/currentUser')
  }
    changePsswordUser(data: FormData): Observable<any> {
  return this._HttpClient.put('Users/ChangePassword', data);
}
 GetEditProfilUser(data: FormData): Observable<any> {
  return this._HttpClient.put('Users', data);
}
}
