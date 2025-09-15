import { Component, OnInit } from '@angular/core';
import { FavService } from '../services/fav.service';
import { ToastrService } from 'ngx-toastr';
import { RecipesService } from '../../admin/components/recipes/services/recipes.service';
import { CategoriesService } from '../../admin/components/categories/services/categories.service';
import { Router } from '@angular/router';
FavService
@Component({
  selector: 'app-favorite',
  templateUrl: './favorite.component.html',
  styleUrls: ['./favorite.component.scss']
})
export class FavoriteComponent  implements OnInit{
  pageSize: number = 10;
  pageNumber: number = 1;
    
    categoryData!: any;
     listData: any[] = [];
     TagList: any[] = [];
   
    catogryData: any[] = [];
 
      constructor(
        private _FavService: FavService,
          private _RecipesService: RecipesService,
            private _CategoriesService: CategoriesService,
   private _Router:Router,
        private _ToastrService: ToastrService,
      ) {}
      imgSrc: string = 'https://upskilling-egypt.com:3006/';
emptyImig: string = '../../../../assets/imges/bg-hero.jpg';

getFullImage(path: string | null): string {
  if (!path) return this.emptyImig;
  return this.imgSrc.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
}
    getAllRecipes() {
      let recipesparam = {
        pageSize: this.pageSize,
        pageNumber: this.pageNumber,
        
       
      };
      this._FavService.getAllfav(recipesparam).subscribe({
        next: (res: any | any) => {
          console.log(res);
          this.categoryData = res;
          this.listData = res.data;
           this.listData = res.data || [];
        },
      });
    }
      ngOnInit(): void {
    this.GitTag();
    this.getCategoreall();
    this.getAllRecipes();
  }

  handlePageEvent(e: any) {
    // this.pageEvent = e;
    // this.length = e.length;
    this.pageSize = e.pageSize;
    this.pageNumber = e.pageIndex;
    this.getAllRecipes();
  }

  GitTag() {
    this._RecipesService.onGetTag().subscribe({
      next: (res) => {
        console.log(res);
        this.TagList = res;
      },
    });
  }

  getCategoreall() {
    let categoryparam = {
      pageSize: 100000,
      pageNumber: 1,
    
    };

    this._CategoriesService.getAllcategorues(categoryparam).subscribe({
      next: (res: any) => {
        console.log(res);
        this.catogryData = res.data;
      },
    });
  }

    deletUeser(id: number) {
    this._RecipesService.Deletitemrecipes(id).subscribe({
      next: (res) => {
        this.listData = this.listData.filter((u) => u.id !== id);
        console.log(res);
      },
      error: () => {},
      complete: () => {
        this._ToastrService.success('تم تعديل البيانات بنجاح', 'Success');
      },
    });
  }
    clos(){
    this._Router.navigate(['dashboard/user/user-ricipe']);
  }

}
