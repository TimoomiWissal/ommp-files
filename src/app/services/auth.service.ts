import { Injectable, signal } from '@angular/core';
import { User, USERS } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSignal = signal<User | null>(null);

  readonly currentUser = this.currentUserSignal.asReadonly();

  login(username: string, password: string): boolean {
    const found = USERS.find(
      u => u.username === username && u.password === password
    );
    if (found) {
      this.currentUserSignal.set(found);
      return true;
    }
    return false;
  }

  logout(): void {
    this.currentUserSignal.set(null);
  }

  isLoggedIn(): boolean {
    return this.currentUserSignal() !== null;
  }
}
