import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoriesService {

  constructor(private _HttpClient:HttpClient) { }
  getAllcategorues(data:any):Observable<any>{
    return this._HttpClient.get('Category',{
      params:data,
    })
  }

  addilmentcatagorues(data:any):Observable<any>{
 return this._HttpClient.post('Category',data)
  }

edit(data:any,id:number):Observable<any>{
 return this._HttpClient.put(`Category/${id}`,data)
  }
    Deletitemrecipes(id:number):Observable<any>{
  return this._HttpClient.delete(`Category/${id}`)
}
  getById(id:number):Observable<any>{
 return this._HttpClient.get(`Category/${id}`,)
  }
}
