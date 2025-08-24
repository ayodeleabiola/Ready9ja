import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../shared/models/product.model';
import { MarketplaceService } from './marketplace.service';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html'
})
export class SearchComponent {
  query = '';
  results$!: Observable<Product[]>;
  constructor(private ms: MarketplaceService) {}
  doSearch() { this.results$ = this.ms.search(this.query || ''); }
}
