import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Product } from '../models';

const API_BASE = environment.apiBaseUrl;

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);

  list(categoryId?: number) {
    let url = `${API_BASE}/api/Products/filter`;

    return this.http.get<Product[]>(url, {
      params: categoryId ? { categoryId } : {},
    });
  }

  getById(id: number) {
    const singleUrl = `${API_BASE}/api/Products/details/${id}`;

    return this.http.get<Product>(singleUrl);
  }

  create(body: Product) {
    return this.http.post(`${API_BASE}/api/Products/create`, body);
  }

  edit(body: Partial<Product> & { productId: number }) {
    return this.http.put(`${API_BASE}/api/Products/edit`, body);
  }

  delete(productId: number) {
    return this.http.delete(`${API_BASE}/api/Products/delete`, {
      params: new HttpParams().set('productId', productId),
    });
  }
}
