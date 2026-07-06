import { Component, inject, signal } from '@angular/core';
import { ImageSelectorService } from '../../Service/image-selector-service';
import { FormControl, FormGroup, MaxLengthValidator, ReactiveFormsModule, Validators } from '@angular/forms';
import { BlogImage } from '../../Models/imageDto';

@Component({
  selector: 'app-image-selector',
  imports: [ReactiveFormsModule],
  templateUrl: './image-selector.html',
  styleUrl: './image-selector.css',
})
export class ImageSelector {
  private imageSelectedService = inject(ImageSelectorService);
  showImageSelector = this.imageSelectedService.showImageSelector.asReadonly();

  Id = signal<string | undefined>(undefined);

  imageRef = this.imageSelectedService.GetAllImages(this.Id);
  isLoading = this.imageRef.isLoading;
  images = this.imageRef.value;

imageSelectorUploadForm = new FormGroup({
  file: new FormControl<File | null | undefined>(null,{
    nonNullable:true,
    validators:[Validators.required]
  }),
  name: new FormControl<string>('',{
    nonNullable:true,
    validators:[Validators.required,Validators.maxLength(100)],
  }),
  title: new FormControl<string>('',{
    nonNullable:true,
    validators:[Validators.required,Validators.maxLength(100)],
  }),
});


  hideImageSelector(){
    this.imageSelectedService.hideImageSelector();
  }
  onFileSelected(event : Event){
      const input = event.target as HTMLInputElement;
      if(!input.files || input.files.length === 0){
        return;
      }
      const file = input.files[0];
      this.imageSelectorUploadForm.patchValue({
        file:file
      });
  }
  onSelectImage(image:BlogImage){
    this.imageSelectedService.selectImage(image.Url);
  }
  onSubmit(){
     const formRawValue = this.imageSelectorUploadForm.getRawValue();
     this.imageSelectedService.uploadImage(
      formRawValue.file!,
      formRawValue.name,
      formRawValue.title
     ).subscribe({
      next:(response)=>{
        this.Id.set(response.Id);
        this.imageSelectorUploadForm.reset();
      },
      error:() => {
        console.log("Something wrong");
      }
     })
     console.log(formRawValue);
  }
}
