import { inject, Injectable, signal } from '@angular/core';
import { LoginIpDto, User } from '../Models/auth.model';
import { HttpClient, httpResource, HttpResourceRef, HttpResourceRequest } from '@angular/common/http';
import { environment } from '../../../../environments';
import { Observable, tap } from 'rxjs';
import { LoginResponse } from '../Models/auth.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private apiBaseUrl = environment.apiBaseUrl;
  user = signal<User | null>(null);
  router = inject(Router);

  loadUser(): HttpResourceRef<User | undefined>{
    return httpResource<User>(() => {
      const request : HttpResourceRequest = {
      url: `${this.apiBaseUrl}/api/auth/me`,
      withCredentials:true,
      }
      return request;
    });
  }

  login(data: LoginIpDto): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${this.apiBaseUrl}/api/auth/login`,
      data,{
        withCredentials:true
      }).pipe(
        tap((userResp) => this.setUser(userResp))
      )
  }

  logout(){
    this.http.post<void>(`${this.apiBaseUrl}/api/auth/logout`,{},{
      withCredentials : true
    }).subscribe({
      next: () => {
        this.setUser(null);
        this.router.navigate(['']);
      }
    })
  }

  setUser(updatedUser:User|null){
    if(updatedUser){
      this.user.set({
        Email:updatedUser.Email,
        Roles:updatedUser.Roles.map(r => r.toLowerCase())
      })
    }
    else{
      this.user.set(null);
    }    
  }
}

