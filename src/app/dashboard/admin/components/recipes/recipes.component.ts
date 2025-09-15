import { IRecipes, IRecipesData } from './interfaces/recipes';
import { Component, OnInit } from '@angular/core';
import { RecipesService } from './services/recipes.service';
import { CategoriesService } from '../categories/services/categories.service';
import { AddEditComponent } from './components/add-edit/add-edit.component';
import { MatDialog } from '@angular/material/dialog';

import { ToastrService } from 'ngx-toastr';
import { DeletRespiceComponent } from './components/delet-respice/delet-respice.component';
import { ViewComponent } from './components/view/view.component';
@Component({
  selector: 'app-recipes',
  templateUrl: './recipes.component.html',
  styleUrls: ['./recipes.component.scss'],
})
export class RecipesComponent implements OnInit {
  constructor(
    private _RecipesService: RecipesService,
    private _CategoriesService: CategoriesService,
    public dialog: MatDialog,
    private _ToastrService: ToastrService,
  ) {}
  pageSize: number = 10;
  pageNumber: number = 1;
  searchname: string = '';
  categoryData!: IRecipes;
  listData: IRecipesData[] = [];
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
      next: (res: IRecipes | any) => {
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
  openDialog1(userinfo: any) {
    const dialogRef = this.dialog.open(DeletRespiceComponent, {
      data: {
        text: ' respice ?',
        info: userinfo,
      },
    });
    dialogRef.afterClosed().subscribe((result) => {
      // console.log(`Dialog result: ${result}`);
      if (result) {
        this.deletUeser(userinfo.id);
       
      }
    });
  }
   openDialog2(userinfo: any) {
    const dialogRef = this.dialog.open(ViewComponent, {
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

  openDialog(id: number = 0): void {
    const dialogRef = this.dialog.open(AddEditComponent, {
      // data: { name: this.name ,id:id},
      data: { id },
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log('The dialog was closed');
    });
  }

 
}
