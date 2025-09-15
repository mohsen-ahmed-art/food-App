import { Component, OnInit } from '@angular/core';
import { CategoriesService } from '../../admin/components/categories/services/categories.service';
import { MatDialog } from '@angular/material/dialog';
import { RecipesService } from '../../admin/components/recipes/services/recipes.service';
import { ToastrService } from 'ngx-toastr';
import { ViewUserComponent } from '../component/view-user/view-user.component';
import { FavService } from '../services/fav.service';

@Component({
  selector: 'app-user-ricipes',
  templateUrl: './user-ricipes.component.html',
  styleUrls: ['./user-ricipes.component.scss']
})
export class UserRicipesComponent implements OnInit {
  constructor(
    private _RecipesService: RecipesService,
    private _CategoriesService: CategoriesService,
    public dialog: MatDialog,
    private _ToastrService: ToastrService,
    private _FavService:FavService
  ) {}
  pageSize: number = 10;
  pageNumber: number = 1;
  searchname: string = '';
  categoryData!: any;
  listData: any[] = [];
  TagList: any[] = [];
  tagIdsearch: number | null = null;
  categoryIdsearch: number | null = null;
  categoryId: string = '';
  catogryData: any[] = [];
  imgSrc: string = 'https://upskilling-egypt.com:3006/';
  emptyImig: string = '../../../../../assets/imges/menu-6.jpg';

  getAllRecipes() {
    let recipesparam = {
      pageSize: this.pageSize,
      pageNumber: this.pageNumber,
      name: this.searchname,
      tagId: this.tagIdsearch,
      categoryId: this.categoryIdsearch,
    };
    this._RecipesService.getAllRecipes(recipesparam).subscribe({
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
      tagId: this.tagIdsearch,
      categoryId: this.categoryIdsearch,
    };

    this._CategoriesService.getAllcategorues(categoryparam).subscribe({
      next: (res: any) => {
        console.log(res);
        this.catogryData = res.data;
      },
    });
  }
 
   openDialog2(userinfo: any) {
    const dialogRef = this.dialog.open(ViewUserComponent, {
      data: {
        text: ' respice ?',
        info: userinfo,
      },
    });
    dialogRef.afterClosed().subscribe((result) => {
      // console.log(`Dialog result: ${result}`);
      // if (result) {
      //   this.deletUeser(userinfo.id);
       
      // }
    });
  }


addfav(id:number){
  this._FavService.AddFav(id).subscribe({
    next:(res)=>{
      console.log(res);
      
    },error:()=>{},complete:()=>{
        this._ToastrService.success('تم اضافه العنصر بنجاح', 'Success');
    }
  })
}

 
}