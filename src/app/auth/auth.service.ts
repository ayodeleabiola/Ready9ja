import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../shared/models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  login(email: string, role: 'buyer' | 'seller' | 'admin', name='Guest'): void {
    const user: User = { id: Date.now(), email, role, name };
    this.currentUserSubject.next(user);
    localStorage.setItem('ready9ja_user', JSON.stringify(user));
  }

  restore(): void {
    const raw = localStorage.getItem('ready9ja_user');
    if (raw) {
      try { this.currentUserSubject.next(JSON.parse(raw)); } catch {}
    }
  }

  logout(): void {
    this.currentUserSubject.next(null);
    localStorage.removeItem('ready9ja_user');
  }
}
