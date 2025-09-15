import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-viwe-user',
  templateUrl: './viwe-user.component.html',
  styleUrls: ['./viwe-user.component.scss']
})
export class ViweUserComponent {
  constructor(  public dialogRef: MatDialogRef<ViweUserComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,) {}
         imgSrc: string = 'https://upskilling-egypt.com:3006/';
  emptyImig: string = '../../../../../assets/imges/menu-6.jpg';
 onNoClick(): void {
    this.dialogRef.close();
  }
}
