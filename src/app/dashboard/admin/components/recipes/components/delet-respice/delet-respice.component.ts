import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-delet-respice',
  templateUrl: './delet-respice.component.html',
  styleUrls: ['./delet-respice.component.scss']
})
export class DeletRespiceComponent {

  constructor(  public dialogRef: MatDialogRef<DeletRespiceComponent>,
      @Inject(MAT_DIALOG_DATA) public data: any,) {}
 onNoClick(): void {
    this.dialogRef.close();
  }
}
