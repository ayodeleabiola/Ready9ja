import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../shared/models/product.model';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private favoritesSubject = new BehaviorSubject<Product[]>([]);
  favorites$ = this.favoritesSubject.asObservable();

  addFavorite(p: Product) {
    if (!this.favoritesSubject.value.find(x => x.id === p.id)) {
      this.favoritesSubject.next([...this.favoritesSubject.value, p]);
    }
  }

  removeFavorite(id: number) {
    this.favoritesSubject.next(this.favoritesSubject.value.filter(x => x.id !== id));
  }
}
