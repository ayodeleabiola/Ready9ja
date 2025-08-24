import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AdminService {
  getRevenueStats() {
    return {
      totalRevenue: 12850000,
      orders: 1023,
      sellers: 84,
      months: ['Jan','Feb','Mar','Apr','May','Jun'],
      revenueSeries: [1000000,1200000,1500000,1800000,2400000,2950000],
      orderSeries: [80,90,120,140,260,333]
    };
  }
}
