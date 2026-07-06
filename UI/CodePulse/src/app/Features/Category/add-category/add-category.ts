import { Component, effect, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AddCategoryRequest } from '../Models/category.model';
import { CategoryService } from '../Services/category-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-category',
  imports: [ReactiveFormsModule],
  templateUrl: './add-category.html',
  styleUrl: './add-category.css',
})
export class AddCategory {
  private router = inject(Router);
  constructor(){
    effect(()=>{
      if(this.categoryService.addCategoryStatus()==='success')
      {
        this.categoryService.addCategoryStatus.set('idel');
         this.router.navigate(['admin/categories']);
      }
      if(this.categoryService.addCategoryStatus()==='error')
      {
        console.log("add category request fail");
      }
    })

  }
  private categoryService = inject(CategoryService);
  addCategoryFormGroup = new FormGroup({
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
    return this.addCategoryFormGroup.controls.Name;
  }

  get urlHandleFormControl(){
    return this.addCategoryFormGroup.controls.UrlHandle;
  }

  onSubmit(){
    const addCategoryFormData = this.addCategoryFormGroup.getRawValue();

    const AddCategoryRequestDto : AddCategoryRequest = {
      Name:addCategoryFormData.Name,
      UrlHandle:addCategoryFormData.UrlHandle,
    };

    this.categoryService.addCategory(AddCategoryRequestDto);

    
  }
}
