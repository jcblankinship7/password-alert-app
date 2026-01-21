import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './change-password.html',
  styleUrls: ['./change-password.scss'],
})
export class ChangePassword {

  newPassword = '';
  private authService = inject(AuthService);
  private router = inject(Router);

  handleSubmit() {
    if (this.newPassword.length < 6) {
      alert('Password must be at least 6 characters.');
      return;
    }
    this.authService.updatePassword(this.newPassword);
    alert('Password updated successfully!');
    this.router.navigate(['/dashboard']);
  }

  cancel() {
    this.router.navigate(['/dashboard']);
  }

}
