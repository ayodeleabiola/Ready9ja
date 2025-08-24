export interface User {
  id: number;
  email: string;
  role: 'buyer' | 'seller' | 'admin';
  name?: string;
}
