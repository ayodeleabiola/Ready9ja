import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  role: 'buyer' | 'seller' | 'admin' = 'buyer';
  name = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.auth.login(this.email || 'guest@ready9ja.test', this.role, this.name || 'Guest');
    if (this.role === 'buyer') this.router.navigate(['/marketplace']);
    if (this.role === 'seller') this.router.navigate(['/products']);
    if (this.role === 'admin') this.router.navigate(['/admin']);
  }
}
