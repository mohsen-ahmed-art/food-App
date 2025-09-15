import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { RecipesService } from '../../services/recipes.service';
import { CategoriesService } from '../../../categories/services/categories.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ViewChild, ElementRef } from '@angular/core';
Router
@Component({
  selector: 'app-add-edit',
  templateUrl: './add-edit.component.html',
  styleUrls: ['./add-edit.component.scss'],
})
export class AddEditComponent implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  files: File[] = [];
   oldImage: string | null = null; // الصورة القديمة
  imgsrc!: File;
  fileKey = 0;
  imagePreview: string | null = null; 
  // imgsrc: any;
  TagList: any[] = [];
  catogryData: any[] = [];
  recipesID: number = 0;
  recipeDita:any;
  recipeImage:any;
 
  constructor(
    private _RecipesService: RecipesService,
    private _CategoriesService: CategoriesService,
    private _ActivatedRoute:ActivatedRoute,
    private _ToastrService:ToastrService,
    private _Router:Router
  ) {
    this.recipesID=_ActivatedRoute.snapshot.params['id'];
    if (this.recipesID) {
      this.getRecipeById(this.recipesID);
    }
  }
  ngOnInit(): void {
    this.GitTag();
    this.getCategore();
  }
  recipesform = new FormGroup({
    name: new FormControl(null),
    description: new FormControl(null),
    price: new FormControl(null),
    tagId: new FormControl(null),
    categoriesIds: new FormControl(null),
    
  });

  GitTag() {
    this._RecipesService.onGetTag().subscribe({
      next: (res) => {
        console.log(res);
        this.TagList = res;
      },
    });
  }
  onSelect(event: any) {
    this.files.push(...event.addedFiles);
    console.log(this.files[0]);
    this.imgsrc = this.files[0];
  }


  onRemove(event: any) {
    this.files.splice(this.files.indexOf(event), 1);
  }

  getCategore() {
    let categoryparam = {
      pageSize: 100000,
      pageNumber: 1,
    };
    this._CategoriesService.getAllcategorues(categoryparam).subscribe({
      next: (res: any) => {
        console.log(res);
        this.catogryData = res.data;
      },
    });
  }
  





onAddRecipe(data: FormGroup) {
  console.log(data);
  let formRecipeData = new FormData();

  formRecipeData.append('name', data.value.name);
  formRecipeData.append('description', data.value.description);
  formRecipeData.append('price', data.value.price);
  formRecipeData.append('tagId', data.value.tagId);
  formRecipeData.append('categoriesIds', data.value.categoriesIds);

  // دالة لحفظ الريسبي
  const saveRecipe = (formData: FormData) => {
    if (this.recipesID) {
      // ✅ Edit Recipe
      this._RecipesService.editRecipe(formData, this.recipesID).subscribe({
        next: (res) => {
          console.log(res);
        },
        error: () => {},
        complete: () => {
          this._ToastrService.success(
            'The item has been updated successfully.',
            'Success'
          );
          data.reset();
          this._Router.navigate(['dashboard/admin/recipes']);
        },
      });
    } else {
      // ✅ Add Recipe
      this._RecipesService.addRecipe(formData).subscribe({
        next: (res) => {
          console.log(res);
          data.reset();
        },
        error: () => {},
        complete: () => {
          this._ToastrService.success(
            'The item has been added successfully.',
            'Success'
          );
              this.resetForm(data); 
        },
      });
    }
  };

  // ✅ لو فيه صورة جديدة
  if (this.imgsrc) {
    formRecipeData.append("recipeImage", this.imgsrc);
    saveRecipe(formRecipeData);
    data.reset();
  } 
  // ✅ لو مفيش صورة جديدة لكن عندنا صورة قديمة
  else if (this.oldImage) {
    fetch(this.oldImage)
      .then(res => res.blob())
      .then(blob => {
        const file = new File([blob], "oldImage.jpg", { type: blob.type });
        formRecipeData.append("recipeImage", file);
        saveRecipe(formRecipeData);
      });
  } 
  // ✅ لو لا جديدة ولا قديمة
  else {
    saveRecipe(formRecipeData);
  }


}

resetForm(data: any) {
  data.reset();
 
    this.files = [];      // ✨ تمسح الصور من الـ dropzone
  this.oldImage = null;// ✨ يخلي Angular يبني input جديد فاضي
}


  clos(){
    this._Router.navigate(['dashboard/admin/recipes']);
  }





  getRecipeById(id: number) {
  this._RecipesService.getRecipeById(this.recipesID).subscribe({
    next: (res) => {
      console.log(res);
      this.recipeDita = res;

      this.recipesform.patchValue({
        name: this.recipeDita.name,
        description: this.recipeDita.description,
        price: this.recipeDita.price,
        tagId: this.recipeDita.tag.id,
        categoriesIds: this.recipeDita.category.map((x: any) => x.id),
      });

      // نخزن اللينك بس
      if (this.recipeDita.imagePath) {
        this.oldImage = `https://upskilling-egypt.com:3006/${this.recipeDita.imagePath}`;
      }else {
        this.oldImage = "";
      }
       this.files = [];
    },
    error: (err) => {},
  });
}

}
