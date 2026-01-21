import { Component, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  state = {
    email: '',
    password: '',
    loginFailed: false
  };

  private authService = inject(AuthService);
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  constructor() {
    console.log('Login component initialized');
    // Only access window in the browser
    if (isPlatformBrowser(this.platformId)) {
      (window as any).loginSubmit = () => this.handleSubmit();
    }
  }

  handleSubmit() {
    
    const success = this.authService.login(this.state.email, this.state.password);
    const authData = this.authService.getAuth();
    
    if (success) {
      this.state.loginFailed = false;
      
      this.router.navigate(['/dashboard']).then(
        (result) => console.log('Navigation result:', result),
        (err) => console.error('Navigation error:', err)
      );
    } else {
      this.state.loginFailed = true;
    }
  }
  
  testClick() {
    console.log('TEST BUTTON CLICKED!');
    alert('Button works!');
  }
}