import { Component } from '@angular/core';
import { ProductService } from './product.service';
import { Product } from '../shared/models/product.model';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
})
export class ProductFormComponent {
  model: Partial<Product> = { name:'', category:'', stock:0, price:0 };

  constructor(private ps: ProductService) {}
  add() {
    if (!this.model.name || !this.model.category) return;
    this.ps.addProduct(this.model as Product);
    this.model = { name:'', category:'', stock:0, price:0 };
  }
}
