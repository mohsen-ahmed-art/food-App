import { Component, OnInit } from '@angular/core';
import { CategoriesService } from '../categories/services/categories.service';
import { RecipesService } from '../recipes/services/recipes.service';
import { MatDialog } from '@angular/material/dialog';
import { AddEditComponent } from '../recipes/components/add-edit/add-edit.component';
import { UsersServicesService } from './services/users-services.service';
import { DeletComponent } from './component/delet/delet.component';
import { ToastrService } from 'ngx-toastr';
import { ViweUserComponent } from './component/viwe-user/viwe-user.component';
@Component({
  selector: 'app-uesrs',
  templateUrl: './uesrs.component.html',
  styleUrls: ['./uesrs.component.scss'],
})
export class UesrsComponent implements OnInit {
  constructor(
    private _UsersServicesService: UsersServicesService,
    private _CategoriesService: CategoriesService,
    public dialog: MatDialog,
    private _ToastrService: ToastrService,
  ) {}
  pageSize: number = 10;
  pageNumber: number = 1;
  searchname: string = '';
  searchKey: string = '';
  categoryData!: any;
  listData: any[] = [];
  TagList: any[] = [];
  role: string = '';
  tagIdsearch: number | null = null;
  categoryIdsearch: number | null = null;
  categoryId: string = '';
  usersData: any[] = [];
  imgSrc: string = 'https://upskilling-egypt.com:3006/';
  emptyImig: string = '../../../../../assets/imges/team-2.jpg';
  getusers() {
    let usersparam = {
      pageSize: this.pageSize,
      pageNumber: this.pageNumber,
      [this.searchKey]: this.searchname,
      groups: this.role,
      // tagId:this.tagIdsearch,
      // categoryId:this.categoryIdsearch,
    };
    this._UsersServicesService.GetAllUsers(usersparam).subscribe({
      next: (res: any) => {
        console.log(res);
        this.usersData = res;
        this.listData = res.data;
      },
    });
  }
  ngOnInit(): void {
    this.getusers();
    this.getUsersall();
  }

  handlePageEvent(e: any) {
    // this.pageEvent = e;
    // this.length = e.length;
    this.pageSize = e.pageSize;
    this.pageNumber = e.pageIndex;
    this. getusers()

  }

  getUsersall() {
    let usersparam = {
      pageSize: 10,
      pageNumber: 1,
      tagId: this.tagIdsearch,
      categoryId: this.categoryIdsearch,
    };

    this._UsersServicesService.GetAllUsers(usersparam).subscribe({
      next: (res: any) => {
        console.log(res);
        this.usersData = res.data;
        this.listData = res.data || [];
      },
    });
  }

  openDialog1(userinfo: any) {
    const dialogRef = this.dialog.open(DeletComponent, {
      data: {
        text: ' User ?',
        info: userinfo,
      },
    });
    dialogRef.afterClosed().subscribe((result) => {
      // console.log(`Dialog result: ${result}`);
      if (result) {
        this.deletUeser(userinfo.id);
        this.getUsersall();
      }
    });
  }


  deletUeser(id: number) {
    this._UsersServicesService.DeletUsers(id).subscribe({
      next: (res) => {
        this.listData = this.listData.filter(u => u.id !== id);
        console.log(res);
      },
      error: () => {},
      complete: () => { this._ToastrService.success('تم تعديل البيانات بنجاح', 'Success');},
    });
  }
   openDialog2(userinfo: any) {
    const dialogRef = this.dialog.open(ViweUserComponent, {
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
  
  openDialog(id: number = 0): void {
    const dialogRef = this.dialog.open(AddEditComponent, {
      // data: { name: this.name ,id:id},
      data: {},
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log('The dialog was closed');
    });
  }
}
