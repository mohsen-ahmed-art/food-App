import { Component, OnInit } from '@angular/core';
import { CategoriesService } from './services/categories.service';
import { Icategory, IcategoryData } from './interfaces/categories';
import { MatDialog } from '@angular/material/dialog';
import { AddEditCategoriesComponent } from './components/add-edit-categories/add-edit-categories.component';
import { ActivatedRoute } from '@angular/router';
import { DeletcategoriesComponent } from './components/deletcategories/deletcategories.component';
@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss'],
})
export class CategoriesComponent implements OnInit {
  // [x: string]: any;
   
  constructor(
    private _CategoriesService: CategoriesService,
    public dialog: MatDialog,
    private _ActivatedRoute: ActivatedRoute
  ) {
   this.recipesID=_ActivatedRoute.snapshot.params['id'];
  }
  recipesID: number = 0;
  pageSize: number = 10;
  name: string = '';
  pageNumber: number = 1;
  searchname: string = '';
  categoryData!: Icategory;
  listData: IcategoryData[] = [];

  getCategore() {
    let categoryparam = {
      pageSize: this.pageSize,
      pageNumber: this.pageNumber,
      name: this.searchname,
    };
    this._CategoriesService.getAllcategorues(categoryparam).subscribe({
      next: (res: Icategory | any) => {
        console.log(res);
        this.categoryData = res;
        this.listData = res.data;
        this.listData = res.data || [];
      },
    });
  }
  ngOnInit(): void {
    this.getCategore();
  }

  handlePageEvent(e: any) {
    // this.pageEvent = e;
    // this.length = e.length;
    this.pageSize = e.pageSize;
    this.pageNumber = e.pageIndex;
    this.getCategore();
  }


  openAddDialog(): void {
  const dialogRef = this.dialog.open(AddEditCategoriesComponent, {
    
    data: null   // 👈 Add
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      this.getCategore(); // refresh
    }
  });
}

openEditDialog(item: any): void {
  const dialogRef = this.dialog.open(AddEditCategoriesComponent, {
   
    data: item   // 👈 Edit
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      this.getCategore(); // refresh
    }
  });
}

  openDialog1(userinfo: any) {
    const dialogRef = this.dialog.open(DeletcategoriesComponent, {
      data: {
        text: 'catagories ?',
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
    deletUeser(id: number) {
    this._CategoriesService.Deletitemrecipes(id).subscribe({
      next: (res) => {
        this.listData = this.listData.filter((u) => u.id !== id);
        console.log(res);
      },
      error: () => {},
      complete: () => {
        // this._ToastrService.success('تم تعديل البيانات بنجاح', 'Success');
      },
    });
  }


}
