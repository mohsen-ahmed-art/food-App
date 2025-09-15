import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { HttpHeaders } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { NgModule } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { ChanngePasswordComponent } from '../channge-password/channge-password.component';
import { SharedServicesService } from '../services/shared-services.service';

SharedServicesService
@Component({
  selector: 'app-profile-user',
  templateUrl:'./profile-user.component.html',
  styleUrls: ['./profile-user.component.scss']
})
 export class ProfileUserComponent implements OnInit {
  usersData: any = {};         
  confirmPassword: string = ''; 
  oldImage: string | null = null;
  newPassword: string = '';     
  selectedFile: File | null = null;
  imgsrc: string | null = null; 
  files: File[] = [];
  IsHide: boolean = true;
      imgSrc :string='https://upskilling-egypt.com:3006/';
 emptyImig:string="../../../../../assets/imges/menu-6.jpg"
 
  constructor(
    public dialog: MatDialog,
    private _SharedServicesService: SharedServicesService,
    private _ToastrService: ToastrService,
     
  ) {}

  ngOnInit(): void {
    this.Getprofile();
  }

 
  Getprofile() {
    this._SharedServicesService.GetProfilUser().subscribe({
      next: (res: any) => {
        this.usersData = res;
       
        if (res.imagePath) {
          this.imgsrc = `https://upskilling-egypt.com:3006/${res.imagePath}`;
        }
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

 
  onSelect(event: any) {
    this.files.push(...event.addedFiles);
    this.selectedFile = this.files[0];
    this.imgsrc = URL.createObjectURL(this.files[0]); 
  }

  onRemove(event: any) {
    this.files.splice(this.files.indexOf(event), 1);
    this.selectedFile = null;
    this.imgsrc = null;
  }

 editprofail() {
  const formData = new FormData();
  formData.append("userName", this.usersData.userName);
  formData.append("email", this.usersData.email);
  formData.append("country", this.usersData.country);
  formData.append("phoneNumber", this.usersData.phoneNumber);
  formData.append("confirmPassword", this.usersData.confirmPassword);

  // ✅ لو فيه صورة جديدة
  if (this.selectedFile) {
    formData.append("profileImage", this.selectedFile);
  } 
  // ✅ لو مفيش صورة جديدة لكن عندنا صورة قديمة
  else if (this.oldImage) {
    fetch(this.oldImage)
      .then(res => res.blob())
      .then(blob => {
        const file = new File([blob], "oldImage.jpg", { type: blob.type });
        formData.append("profileImage", file);

        this.sendProfileUpdate(formData); // 🔹 استدعاء هنا
      });
    return; // علشان ميتنفذش الكود اللي تحت قبل الـ fetch
  }

  // ✅ تنفيذ طلب التعديل
  this.sendProfileUpdate(formData);
}

// دالة مساعدة تبعت الـ request
private sendProfileUpdate(formData: FormData) {
  this._SharedServicesService.GetEditProfilUser(formData).subscribe({
    next: (res: any) => {
      console.log(res);
      this._ToastrService.success('تم تعديل البيانات بنجاح', 'Success');
      this.Getprofile();
    },
    error: (err) => {
      this._ToastrService.error('حصل خطأ أثناء التعديل', 'Error');
      console.error(err);
    }
  });
}


  openDialog(id:number=0): void {
    
    const dialogRef = this.dialog.open( ChanngePasswordComponent , {
      // data: { name: this.name ,id:id},
 data: { id }
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log('The dialog was closed');
    
    });
}
 }
