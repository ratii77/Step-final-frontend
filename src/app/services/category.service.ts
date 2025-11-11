import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Category } from '../models';

const API_BASE = environment.apiBaseUrl;

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private http = inject(HttpClient);

  list() {
    return this.http.get<Category[]>(`${API_BASE}/api/Categories`);
  }

  create(name: string) {
    return this.http.post(
      `${API_BASE}/api/Categories/create/${encodeURIComponent(name)}`,
      {}
    );
  }

  edit(categoryId: number, name: string) {
    const params = new HttpParams().set('name', name);
    return this.http.put(
      `${API_BASE}/api/Categories/edit/${categoryId}`,
      {},
      { params }
    );
  }

  delete(categoryId: number) {
    return this.http.delete(`${API_BASE}/api/Categories/delete/${categoryId}`);
  }
}
