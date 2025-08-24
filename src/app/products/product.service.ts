import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../shared/models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private productsSubject = new BehaviorSubject<Product[]>([
    { id: 1, name: 'Infinix Note', category: 'Phones', stock: 20, price: 120000, imageUrl: '', description: 'Affordable smartphone' },
    { id: 2, name: 'Tecno Spark', category: 'Phones', stock: 30, price: 85000, imageUrl: '', description: 'Entry level' },
    { id: 3, name: 'HP Laptop 15', category: 'Computers', stock: 8, price: 450000, imageUrl: '', description: 'Reliable workhorse' },
    { id: 4, name: 'Jumia Fan', category: 'Home', stock: 50, price: 35000, imageUrl: '', description: 'Stay cool' },
  ]);
  products$ = this.productsSubject.asObservable();

  addProduct(p: Product) {
    const prod = { ...p, id: Date.now() };
    this.productsSubject.next([...this.productsSubject.value, prod]);
  }

  updateProduct(p: Product) {
    const updated = this.productsSubject.value.map(x => x.id === p.id ? p : x);
    this.productsSubject.next(updated);
  }

  deleteProduct(id: number) {
    this.productsSubject.next(this.productsSubject.value.filter(x => x.id !== id));
  }
}
