import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-deletcategories',
  templateUrl: './deletcategories.component.html',
  styleUrls: ['./deletcategories.component.scss']
})
export class DeletcategoriesComponent {
constructor(  public dialogRef: MatDialogRef<DeletcategoriesComponent>,
      @Inject(MAT_DIALOG_DATA) public data: any,) {}
 onNoClick(): void {
    this.dialogRef.close();
  }
}
