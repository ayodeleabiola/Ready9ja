export interface Product {
  id: number;
  name: string;
  category: string;
  stock: number;
  price: number;
  imageUrl?: string;
  sellerId?: number;
  description?: string;
}
