import { Component, effect, inject, input } from '@angular/core';
import { BlogpostService } from '../Services/blogpost-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MarkdownModule } from 'ngx-markdown';
import { CategoryService } from '../../Category/Services/category-service';
import { routes } from '../../../app.routes';
import { Router } from '@angular/router';
import { UpdateBlogpostRequest } from '../Models/blogpost.model';
import { ImageSelectorService } from '../../../Shared/Service/image-selector-service';

@Component({
  selector: 'app-edit-blogposts',
  imports: [ReactiveFormsModule,MarkdownModule],
  templateUrl: './edit-blogposts.html',
  styleUrl: './edit-blogposts.css',
})
export class EditBlogposts {
  Id = input<string | undefined>();
  router = inject(Router);
  blogpostServiceRef = inject(BlogpostService);
  getBlogpostRef = this.blogpostServiceRef.getBlogpostById(this.Id);

  categoryService = inject(CategoryService);
  imageSelectedService = inject(ImageSelectorService);

  private categoryResponseRef = this.categoryService.getAllCategories();
  categoryResponseList = this.categoryResponseRef.value;

  // If you want a shortcut:
  private blogpostResponse = this.getBlogpostRef.value;

  editblogpostForm = new FormGroup({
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

  effectRef = effect(()=>{
    if(this.blogpostResponse()){
      this.editblogpostForm.patchValue({        
        Title: this.blogpostResponse()?.Title,
        ShortDescription: this.blogpostResponse()?.ShortDescription,
        Content: this.blogpostResponse()?.Content,
        FeaturedImageUrl: this.blogpostResponse()?.FeaturedImageUrl,
        UrlHandle: this.blogpostResponse()?.UrlHandle,
        PublishedDate: new Date(this.blogpostResponse()?.PublishedDate!).toISOString().split('T')[0],
        Author: this.blogpostResponse()?.Author,
        IsVisible: this.blogpostResponse()?.IsVisible,
        Category: this.blogpostResponse()?.Categories.map(x => x.Id),       
      })
    }
  });

  imageSelectedRef = effect(()=>{
    const selectedImgUrl = this.imageSelectedService.selectedImage(); 
    if(selectedImgUrl){
        this.editblogpostForm.patchValue({
          FeaturedImageUrl:selectedImgUrl,
        });
    }
  });

  onSubmit(){
     const Id = this.Id();
    if(this.editblogpostForm.valid || Id){
      const formValue = this.editblogpostForm.getRawValue(); 
      const updateBlogpostdto : UpdateBlogpostRequest = {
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
      this.blogpostServiceRef.UpdateBlogpost(Id,updateBlogpostdto).subscribe({
        next: (response)=>{
            this.router.navigate(['/admin/blogposts']);
        },
        error: ()=>{
          console.error("something wrong");
          this.router.navigate(['/admin/blogposts']);
        }               
      });
    }
  }
  
  deleteBlogpost()
  {
    const Id = this.Id();
    if(Id){
      this.blogpostServiceRef.DeleteBlogpost(Id).subscribe({
        next:()=>{
        this.router.navigate(['/admin/blogposts']);
      },
      error : ()=>{
        console.error("something wrong");
        this.router.navigate(['/admin/blogposts']);
      }
      })  
    }
  }

  openImageSelector(){
    this.imageSelectedService.displayImageSelector();
  }
}

