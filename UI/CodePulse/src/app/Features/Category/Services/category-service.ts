import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable, InputSignal, signal } from '@angular/core';
import { AddCategoryRequest, Category,  UpdateCategoryRequest} from '../Models/category.model'
import { Observable } from 'rxjs';
import { environment } from '../../../../environments';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private http = inject(HttpClient);
  private apiBaseUrl = environment.apiBaseUrl;

  addCategoryStatus = signal<'idel' | 'loading' | 'error' | 'success'>('idel');
  updateCategoryStatus = signal<'idel' | 'loading' | 'error' | 'success'>('idel');
  
  addCategory(category:AddCategoryRequest){
    this.addCategoryStatus.set('loading');
    this.http.post<void>(`${this.apiBaseUrl}/api/Categories`,category,{
      withCredentials: true,
    }).subscribe({      
      next:()=>{
        this.addCategoryStatus.set('success');
      },
      error:()=>{
        this.addCategoryStatus.set('error');
      },
    })
  }
  getAllCategories(){
    return httpResource<Category[]>(() => `${this.apiBaseUrl}/api/Categories`);
  }
  getCategoryById(Id:InputSignal<string|undefined>){
    return httpResource<Category>(() => `${this.apiBaseUrl}/api/Categories/${Id()}`);
  }

  updateCategory(Id:InputSignal<string|undefined>,updateCategorydto:UpdateCategoryRequest){
    this.http.put<void>(`${this.apiBaseUrl}/api/Categories/${Id()}`,updateCategorydto,{
      withCredentials:true
    }).subscribe({
      next:()=>{
        this.updateCategoryStatus.set('success');
      },
      error:()=>{
        this.updateCategoryStatus.set('error');
      },
    })
  }

  DeleteCategory(Id:InputSignal<string|undefined>):Observable<void>
  {
    return this.http.delete<void>(`${this.apiBaseUrl}/api/Categories/${Id()}`,{
      withCredentials:true
    })
  }
}
