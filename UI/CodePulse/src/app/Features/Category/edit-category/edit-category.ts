import { Component, effect, inject, input } from '@angular/core';
import { CategoryService } from '../Services/category-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UpdateCategoryRequest } from '../Models/category.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit-category',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-category.html',
  styleUrl: './edit-category.css',
})
export class EditCategory {
  constructor(){
    effect(()=>{
      if (this.categoryService.updateCategoryStatus() === 'success') {
        this.categoryService.updateCategoryStatus.set('idel');
        this.router.navigate(['/admin/categories']);
      }
      if (this.categoryService.updateCategoryStatus() === 'error') {
        this.categoryService.updateCategoryStatus.set('idel');
        console.log("something wrong");
      }
    })
  }

  private router = inject(Router);
  categoryService = inject(CategoryService);
  Id = input<string>();  
  categoryServiceRef = this.categoryService.getCategoryById(this.Id);
  result = this.categoryServiceRef.value;  

  editCategoryFormGroup = new FormGroup({
    Name:new FormControl<string>('',{
      nonNullable:true,
      validators:[Validators.required,Validators.maxLength(100)]
    }),
    UrlHandle:new FormControl<string>('',{
      nonNullable:true,
      validators:[Validators.required,Validators.maxLength(100)]
    }),
  });

  get nameFormControl(){
    return this.editCategoryFormGroup.controls.Name;
  }

  get urlHandleFormControl(){
    return this.editCategoryFormGroup.controls.UrlHandle;
  }

effectRef = effect(()=>{
  this.editCategoryFormGroup.controls.Name.patchValue(this.result()?.Name ?? '');
  this.editCategoryFormGroup.controls.UrlHandle.patchValue(this.result()?.UrlHandle ?? '');
})

onSubmit(){
  const Id = this.Id();
  if(!this.editCategoryFormGroup.valid || !Id){
    return;
  }
    const formRawValue = this.editCategoryFormGroup.getRawValue(); 
    const updateCategorydto : UpdateCategoryRequest = {
      Name: formRawValue.Name,
      UrlHandle: formRawValue.UrlHandle,
    } 
    this.categoryService.updateCategory(this.Id,updateCategorydto)
  }
deleteCategory()
{
  const Id = this.Id();
  if(!Id){
    return;
  }
  this.categoryService.DeleteCategory(this.Id).subscribe({
    next:()=>{
    this.router.navigate(['/admin/categories']);
  },
   error : ()=>{
    console.error("something wrong");
    this.router.navigate(['/admin/categories']);
  }
  })  
}
}