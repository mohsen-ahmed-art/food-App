import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FavService } from '../../services/fav.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-view-user',
  templateUrl: './view-user.component.html',
  styleUrls: ['./view-user.component.scss']
})
export class ViewUserComponent  {
constructor(  public dialogRef: MatDialogRef<ViewUserComponent>,
 private _FavService:FavService,
  private _ToastrService: ToastrService,
      @Inject(MAT_DIALOG_DATA) public data: any,) {}



         imgSrc: string = 'https://upskilling-egypt.com:3006/';
  emptyImig: string = '../../../../../assets/imges/menu-6.jpg';
 onNoClick(): void {
    this.dialogRef.close();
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

