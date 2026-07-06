import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/auth-service';
import {LoginIpDto} from '../Models/auth.model'

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  authService = inject(AuthService);
  loginFormGroup = new FormGroup({
    email:new FormControl<string>('',{
      nonNullable : true,
      validators :[Validators.required]
    }),
    password:new FormControl<string>('',{
      nonNullable : true,
      validators :[Validators.required]
    }),
  });

  get emailFormContol(){
    return this.loginFormGroup.controls.email;
  };

  get passwordFormContol(){
    return this.loginFormGroup.controls.password;
  };

  onSubmit(){
    const formRawValue = this.loginFormGroup.getRawValue();
    const LoginIpDto : LoginIpDto ={
        Email : formRawValue.email,
        Password: formRawValue.password
    } 
    this.authService.login(LoginIpDto).subscribe({
      next:(loginResponse)=>{
        console.log(loginResponse);
      },
      error:()=>{
        console.log("something wrong");
      }
    })
  }
}

