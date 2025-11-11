import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Review } from '../models';

const API_BASE = environment.apiBaseUrl;

@Injectable({ providedIn: 'root' })
export class ReviewService {
  private http = inject(HttpClient);

  getByProduct(productId: number) {
    return this.http.get<Review[]>(`${API_BASE}/api/Reviews/${productId}`);
  }

  create(body: Review) {
    return this.http.post(`${API_BASE}/api/Reviews/create`, body);
  }

  edit(body: { comment?: string | null; reviewId: number; rate: number }) {
    return this.http.put(`${API_BASE}/api/Reviews/edit`, body);
  }

  delete(reviewId: number) {
    return this.http.delete(`${API_BASE}/api/Reviews/delete/${reviewId}`);
  }
}
