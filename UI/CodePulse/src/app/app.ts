import { Component, effect, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './Core/Components/navbar/navbar';
import { AuthService } from './Features/Auth/services/auth-service';
import { ImageSelector } from './Shared/Components/image-selector/image-selector';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar,ImageSelector],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('CodePulse');
  authService = inject(AuthService);
  loadUserRef = this.authService.loadUser();
  user = this.loadUserRef.value;

  effectRef = effect(() => {
    const userValue = this.user();
    if(userValue){
      this.authService.setUser(userValue);
    }
  });
}
