import { Injectable } from '@angular/core';

interface User {
  email: string;
  password: string;
  user: { name: string };
  tasks: string[];
  meta: {
    suggestPasswordChange: boolean;
    breachedAccounts: Array<{ name: string; addedDate: string }>;
  };
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private authData: User | null = null;

  private users: User[] = [
    { 
      email: 'safe@example.com', 
      password: 'pw', 
      user: { name: 'Safe User' },
      tasks: ['Review security settings', 'Update profile picture'],
      meta: { suggestPasswordChange: false, breachedAccounts: [] }
    },
    { 
      email: 'unsafe@example.com', 
      password: 'pw', 
      user: { name: 'Unsafe User' },
      tasks: ['Change password immediately'],
      meta: { 
        suggestPasswordChange: true,
        breachedAccounts: [{ name: 'Adobe', addedDate: '2023-10-12' }]
      }
    }
  ];

  login(email: string, password: string): boolean {
    const found = this.users.find(u => u.email === email && u.password === password);
    if (found) {
      this.authData = JSON.parse(JSON.stringify(found));
      return true;
    }
    return false;
  }

  getAuth(): User | null { 
    return this.authData; 
  }
  
  setAuth(data: User | null): void { 
    this.authData = data; 
  }

  logout(): void { 
    this.authData = null; 
  }

  updatePassword(newPwd: string): void {
    if (this.authData) {
      this.authData.password = newPwd;
      this.authData.meta.suggestPasswordChange = false;
      this.authData.meta.breachedAccounts = []; 
    }
  }

  clearBreachAlert(): void {
    if (this.authData?.meta) {
      this.authData.meta.suggestPasswordChange = false;
      this.authData.meta.breachedAccounts = [];
    }
  }
}