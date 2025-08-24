import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ProductService } from '../products/product.service';

@Injectable({ providedIn: 'root' })
export class MarketplaceService {
  constructor(private ps: ProductService) {}
  search(term: string) {
    return this.ps.products$.pipe(
      map(products => products.filter(p => (p.name+p.category).toLowerCase().includes(term.toLowerCase())))
    );
  }
}
