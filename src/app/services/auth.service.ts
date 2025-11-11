import { environment } from '../../environments/environment';
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, tap } from 'rxjs/operators';
import { jwtDecode } from 'jwt-decode';
import { User } from '../models';

const API_BASE = environment.apiBaseUrl;
const TOKEN_KEY = 'accessToken';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  login(email: string, password: string) {
    return this.http
      .post<{ value: { accessToken: string } }>(`${API_BASE}/api/Auth/login`, {
        email,
        password,
      })
      .pipe(
        map((res) => res.value.accessToken),
        tap((token) => {
          if (token) {
            localStorage.setItem(TOKEN_KEY, token);
          }
        })
      );
  }

  register(username: string, email: string, password: string) {
    return this.http.post(`${API_BASE}/api/Auth/register`, {
      username,
      email,
      password,
    });
  }

  verifyEmail(email: string, code: string) {
    return this.http.post(`${API_BASE}/api/Auth/verify-email`, { email, code });
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
  }

  get token(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  get isAuthenticated(): boolean {
    return !!this.token;
  }

  getUser() {
    return this.http.get<User>(`${API_BASE}/api/Auth/me`);
  }
}
