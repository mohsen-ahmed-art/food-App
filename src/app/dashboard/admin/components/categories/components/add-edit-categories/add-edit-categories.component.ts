import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { IcategoryData } from '../../interfaces/categories';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CategoriesService } from '../../services/categories.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-add-edit-categories',
  templateUrl: './add-edit-categories.component.html',
  styleUrls: ['./add-edit-categories.component.scss'],
})
export class AddEditCategoriesComponent {

  recipeDita: any;
  isEditMode = false;   // 👈 أضفنا flag يحدد add/edit

  constructor(
    public dialogRef: MatDialogRef<AddEditCategoriesComponent>,
    @Inject(MAT_DIALOG_DATA) public data: IcategoryData,  // 👈 هنا هستقبل ال data
    private _CategoriesService: CategoriesService,
    private _ToastrService: ToastrService
  ) {
    if (data) {
      // 👈 لو فيه data معناها Edit
      this.isEditMode = true;
      this.recipeDita = data;

      // عشان الفورم يبقى فيه القيم القديمة
      this.addform.patchValue({
        name: this.recipeDita.name,
      });
    }
  }

  addform = new FormGroup({
    name: new FormControl(null),
  });

  onNoClick(): void {
    this.dialogRef.close();
  }

  onAdditem(data: FormGroup) {
    if (this.isEditMode) {
      // 👈 Edit
      this._CategoriesService.edit(data.value, this.recipeDita.id).subscribe({
        next: (res) => {
          console.log(res);
           this._ToastrService.success('The item has been updated successfully.', 'Success');
          this.dialogRef.close(true);
        },
        error: () => {
          this._ToastrService.error('Update failed', 'Error');
        },
        complete: () => {
       
          data.reset();
          this.dialogRef.close(true);
        },
      });
    } else {
      // 👈 Add
      this._CategoriesService.addilmentcatagorues(data.value).subscribe({
        next: (res) => {
          console.log(res);
        },
        error: () => {},
        complete: () => {
          this._ToastrService.success(
            'The item has been added successfully.',
            'Success'
          );
          data.reset();
          this.dialogRef.close(true);
        },
      });
    }
  }
}