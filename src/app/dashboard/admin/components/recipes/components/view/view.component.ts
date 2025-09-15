import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.scss']
})
export class ViewComponent {
constructor(  public dialogRef: MatDialogRef<ViewComponent>,

      @Inject(MAT_DIALOG_DATA) public data: any,) {}
         imgSrc: string = 'https://upskilling-egypt.com:3006/';
  emptyImig: string = '../../../../../assets/imges/menu-6.jpg';
 onNoClick(): void {
    this.dialogRef.close();
  }
}
