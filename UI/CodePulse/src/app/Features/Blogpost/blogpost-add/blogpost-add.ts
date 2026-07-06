import { Component,effect, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BlogpostService } from '../Services/blogpost-service';
import { Router } from '@angular/router';
import { MarkdownComponent } from 'ngx-markdown';
import { CreateBlogpostRequestDto } from '../Models/blogpost.model';
import { CategoryService } from '../../Category/Services/category-service';
import { ImageSelectorService } from '../../../Shared/Service/image-selector-service';

@Component({
  selector: 'app-blogpost-add',
  imports: [ReactiveFormsModule,MarkdownComponent],
  templateUrl: './blogpost-add.html',
  styleUrl: './blogpost-add.css',
})
export class BlogpostAdd {
  blogPostService = inject(BlogpostService);
  categoryService = inject(CategoryService);
  imageSelectedService = inject(ImageSelectorService);

  private categoryResponseRef = this.categoryService.getAllCategories();
  categoryResponseList = this.categoryResponseRef.value;

  router = inject(Router);
  addblogpostForm = new FormGroup({
    Title: new FormControl<string>('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(1),
        Validators.maxLength(100),
      ],
    }),
    ShortDescription: new FormControl<string>('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(1),
        Validators.maxLength(300),
      ],
    }),
    Content: new FormControl<string>('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(1),
      ],
    }),
    FeaturedImageUrl: new FormControl<string>('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.maxLength(200),
      ],
    }),
    UrlHandle: new FormControl<string>('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.maxLength(200),
      ],
    }),
    PublishedDate: new FormControl<string>(new Date().toISOString().split('T')[0], {
      nonNullable: true,
      validators: [
        Validators.required,
      ],
    }),
    Author: new FormControl<string>('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.maxLength(100),
      ],
    }),
    IsVisible: new FormControl<boolean>(true, {
      nonNullable: true,
    }),
    Category: new FormControl<string[]>([]),
  });
   openImageSelector(){
    this.imageSelectedService.displayImageSelector();
  }
  onSubmit(){
    const formValue=this.addblogpostForm.getRawValue();
    console.log(formValue);
    const requestDto : CreateBlogpostRequestDto ={
      Title: formValue.Title,
      ShortDescription: formValue.ShortDescription,
      Content: formValue.Content,
      FeaturedImageUrl: formValue.FeaturedImageUrl,
      UrlHandle: formValue.UrlHandle,
      PublishedDate: new Date(formValue.PublishedDate),
      Author: formValue.Author,
      IsVisible: formValue.IsVisible,
      Category: formValue.Category ?? []
    }
    this.blogPostService.createBlogpost(requestDto).subscribe({
      next:(response)=>{
        console.log(response);
          this.router.navigate(['/admin/blogposts']);
      },
      error : ()=>{
          console.error("something get wrong");
      }
    })
  }
  imageSelectedRef = effect(()=>{
    const selectedImgUrl = this.imageSelectedService.selectedImage(); 
    if(selectedImgUrl){
        this.addblogpostForm.patchValue({
          FeaturedImageUrl:selectedImgUrl,
        });
    }
  });
}
