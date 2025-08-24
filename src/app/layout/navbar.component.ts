import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  user$: any;

  constructor(private auth: AuthService) {}

  ngOnInit(): void {
    this.auth.restore();
    this.user$ = this.auth.currentUser$;
  }

  logout() {
    this.auth.logout();
  }
}
