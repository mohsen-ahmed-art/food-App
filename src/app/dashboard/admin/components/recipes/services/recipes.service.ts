import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RecipesService {

  constructor(private _HttpClient:HttpClient) { }
  onGetTag():Observable<any> {
   return this._HttpClient.get("tag")
  }
    getAllRecipes(data:any){
    return this._HttpClient.get('Recipe',{
      params:data,
    })
  }
  addRecipe(data:any):Observable<any>{
    return this._HttpClient.post('Recipe',data);
  } 
    editRecipe(data:any,id:number):Observable<any>{
    return this._HttpClient.put(`Recipe/${id}`,data);
  } 
     getRecipeById(id:number):Observable<any>{
    return this._HttpClient.get(`Recipe/${id}`);
  } 
  Deletitemrecipes(id:number):Observable<any>{
  return this._HttpClient.delete(`Recipe/${id}`)
}
}
