import { Component } from '@angular/core';
import { AdminService } from './admin.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  stats: any;

  constructor(private as: AdminService) {
    this.stats = this.as.getRevenueStats();
  }
}
