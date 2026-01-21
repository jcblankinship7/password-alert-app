import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth';

@Component({
  selector: 'app-root',
  standalone: true,
  // Note: We removed Login and Dashboard from imports because 
  // RouterOutlet handles loading them via app.routes.ts
  imports: [
    RouterOutlet,
    CommonModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('password-alert-app');
  private authService = inject(AuthService);
  private router = inject(Router);

  get isLoggedIn(): boolean {
    return !!this.authService.getAuth();
  }

  get userName(): string {
    return this.authService.getAuth()?.user?.name || 'User';
  }

  goToDashboard() {
    if (this.isLoggedIn) {
      this.router.navigate(['/dashboard']);
    } else {
      this.router.navigate(['/login']);
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}