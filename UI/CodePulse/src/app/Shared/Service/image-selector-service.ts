import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { environment } from '../../../environments';
import { Observable } from 'rxjs';
import { BlogImage } from '../Models/imageDto';

@Injectable({
  providedIn: 'root',
})
export class ImageSelectorService {
  http = inject(HttpClient);
  baseApiUrl = environment.apiBaseUrl;
  showImageSelector = signal<boolean>(false);
  selectedImage = signal<string|null>(null);

  displayImageSelector(){
    this.showImageSelector.set(true);
  }

  hideImageSelector(){
    this.showImageSelector.set(false);
  }

  uploadImage(File:File,Name:string,Title:string):Observable<BlogImage>{
      const formData = new FormData();
      formData.append('File',File);
      formData.append('Name',Name);
      formData.append('Title',Title);

      return this.http.post<BlogImage>(`${this.baseApiUrl}/api/images`,formData)
  }

  GetAllImages(Id : WritableSignal<string|undefined>): HttpResourceRef<BlogImage[] | undefined>{
    return httpResource<BlogImage[]>(()=>{
      Id();
      return `${this.baseApiUrl}/api/images`
    })
  }

  selectImage(imageUrl:string){
    this.selectedImage.set(imageUrl);
    this.hideImageSelector();
  }
}
