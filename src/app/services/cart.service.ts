import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { CartItem } from '../models';

const API_BASE = environment.apiBaseUrl;

@Injectable({ providedIn: 'root' })
export class CartService {
  private http = inject(HttpClient);

  // Example: addToCart(productId: number)
  // return this.http.post(`${API_BASE}/api/Carts/create/${productId}`, {});
  addToCart(productId: number) {
    return this.http.post(`${API_BASE}/api/Carts/create/${productId}`, {});
  }

  // Example: getCart
  // return this.http.get<CartItem[]>(`${API_BASE}/api/Carts`);
  getCart() {
    return this.http.get<{ value: CartItem[] }>(`${API_BASE}/api/Carts`);
  }

  editItem(itemId: number, quantity: number) {
    return this.http.put(`${API_BASE}/api/Carts/edit`, { itemId, quantity });
  }

  deleteItem(itemId: number) {
    return this.http.delete(`${API_BASE}/api/Carts/delete/${itemId}`);
  }

  checkout() {
    return this.http.post(`${API_BASE}/api/Carts/checkout`, {});
  }
}
