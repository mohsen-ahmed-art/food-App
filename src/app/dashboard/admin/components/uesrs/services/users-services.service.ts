import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersServicesService {

  constructor(private _HttpClient:HttpClient) { }
    GetAllUsers(data:any):Observable<any>{
    return this._HttpClient.get('Users',{
      params:data,
    })
  }

 
  GetEditProfilUser(data: FormData): Observable<any> {
  return this._HttpClient.put('Users', data);
}

DeletUsers(id:number):Observable<any>{
  return this._HttpClient.delete(`Users/${id}`)
}
}
