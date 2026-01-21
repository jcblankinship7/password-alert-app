import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { CommonModule } from '@angular/common';
import { TasksCard } from '../tasks-card/tasks-card';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, TasksCard],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss'],
})
export class Dashboard implements OnInit {
  auth: any = null;

  private authService = inject(AuthService);
  private router = inject(Router);

  ngOnInit() {
    console.log('Dashboard ngOnInit called');
    this.auth = this.authService.getAuth();
    console.log('Auth data:', this.auth);

    // Redirect to login if no auth data
    if (!this.auth) {
      this.router.navigate(['/']);
      return;
    }

  }

  goToChangePassword() {
    this.router.navigate(['/change-password']);
  }

  dismissAlert() {
    this.authService.clearBreachAlert();
    // Update local reference to trigger template refresh
    this.auth = this.authService.getAuth();
  }
}