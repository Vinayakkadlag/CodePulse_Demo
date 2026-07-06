import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable, InputSignal } from '@angular/core';
import { environment } from '../../../../environments';
import { Observable } from 'rxjs';
import { Blogposts, CreateBlogpostRequestDto, UpdateBlogpostRequest} from '../Models/blogpost.model';


@Injectable({
  providedIn: 'root',
})
export class BlogpostService {  
  http = inject(HttpClient);
  apiBaseUrl = environment.apiBaseUrl;

  createBlogpost(data:CreateBlogpostRequestDto):Observable<Blogposts> {
    return this.http.post<Blogposts>(`${this.apiBaseUrl}/api/Blogposts`,data,{
      withCredentials:true
    });
  }

  getBlogpostList():HttpResourceRef<Blogposts[] |undefined>
  {
    return httpResource<Blogposts[]>(() => `${this.apiBaseUrl}/api/Blogposts`);
  }
  getBlogpostById(id: InputSignal<string | undefined>): HttpResourceRef<Blogposts | undefined> 
  {
    return httpResource<Blogposts>(() => `${this.apiBaseUrl}/api/Blogposts/${id()}`);
  }
  getBlogpostByUrlHandle(urlHandle: InputSignal<string | undefined>): HttpResourceRef<Blogposts | undefined> 
  {
    return httpResource<Blogposts>(() => `${this.apiBaseUrl}/api/Blogposts/${urlHandle()}`);
  }
  UpdateBlogpost(Id: string|undefined, updateBlogpostdto: UpdateBlogpostRequest):Observable<Blogposts> {
    return this.http.put<Blogposts>(`${this.apiBaseUrl}/api/Blogposts/${Id}`,updateBlogpostdto,{
      withCredentials:true
    });
  }
  DeleteBlogpost(Id: string | undefined) {
    return this.http.delete<Blogposts>(`${this.apiBaseUrl}/api/Blogposts/${Id}`,{
      withCredentials:true
    });
  }
}
