import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { ChangePassword } from './components/change-password/change-password';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'dashboard', component: Dashboard },
  { path: 'change-password', component: ChangePassword },
  { path: '**', redirectTo: '' }
];