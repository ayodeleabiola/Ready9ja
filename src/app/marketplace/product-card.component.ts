import { Component, Input } from '@angular/core';
import { Product } from '../shared/models/product.model';
import { FavoritesService } from '../reviews-favorites/favorites.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {
  @Input() product!: Product;
  constructor(private fav: FavoritesService) {}
  addFav(){ this.fav.addFavorite(this.product); }
}
