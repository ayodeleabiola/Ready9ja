import { Component } from '@angular/core';
import { FavoritesService } from './favorites.service';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.component.html'
})
export class FavoritesComponent {
  favs$ = this.fs.favorites$;
  constructor(private fs: FavoritesService) {}
  remove(id: number){ this.fs.removeFavorite(id); }
}
