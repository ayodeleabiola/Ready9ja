import { Component } from '@angular/core';
import { ProductService } from './product.service';
import { Product } from '../shared/models/product.model';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html'
})
// ...existing code...
export class ProductListComponent {
  displayedColumns = ['name','category','stock','price','actions'];
  products$: any;

  editing: Product | null = null;
  draft: Partial<Product> = {};

  constructor(private ps: ProductService) {
    this.products$ = this.ps.products$;
  }

  startEdit(p: Product) { this.editing = { ...p }; this.draft = { ...p }; }
  cancel() { this.editing = null; this.draft = {}; }
  save() {
    if (!this.editing) return;
    const updated: Product = { ...this.editing, ...this.draft } as Product;
    this.ps.updateProduct(updated);
    this.cancel();
  }
  remove(id: number) { this.ps.deleteProduct(id); }
}
// ...existing code...