import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
interface IMenu{
  title:string,
    icon:string,
    mneuLink:string,
    isActive:boolean,
}
@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})

export class SidebarComponent {
    constructor(private router: Router,private toastr: ToastrService) {}
isAdmin():boolean{
  return localStorage.getItem('role')==='SuperAdmin'?true:false;

}
isUser():boolean{
  return localStorage.getItem('role')==='SystemUser'?true:false;

}

 logout() {
    localStorage.removeItem('userToken'); 
     localStorage.removeItem('role');
      localStorage.removeItem('userName');
    this.toastr.success('تم الخروج بنجاح', ' success');

    this.router.navigate(['auth/login']);  
  }

 
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }


menu:IMenu[]=[
  {
    title:'home',
    icon:'fa-house',
    mneuLink:'/dashboard/home',
    isActive:this.isAdmin()||this.isUser(),
  },
    {
    title:'Users',
    icon:'fa-users',
    mneuLink:'/dashboard/admin/users',
    isActive:this.isAdmin(),
  },
    {
    title:'Recipes',
    icon:'fa-bowl-food',
    mneuLink:'/dashboard/admin/recipes',
    isActive:this.isAdmin(),
  },
     {
    title:'User Recipes',
    icon:'fa-bowl-food',
    mneuLink:'/dashboard/user/user-ricipe',
    isActive:this.isUser(),
  },
    {
    title:'Favorites',
    icon:'fa-heart',
    mneuLink:'/dashboard/user/fav',
    isActive:this.isUser(),
  },
    {
    title:'Categories',
    icon:' fa-table',
    mneuLink:'/dashboard/admin/categories',
    isActive:this.isAdmin(),
  },
 
]
}
