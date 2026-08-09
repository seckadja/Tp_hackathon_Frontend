import { Injectable, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthResponse, LoginRequest, RegisterRequest } from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = `${environment.apiUrl}/auth`;
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  currentUsername = signal<string | null>(null);
  currentRole = signal<string | null>(null);

  constructor(private http: HttpClient) {
    if (this.isBrowser) {
      this.currentUsername.set(localStorage.getItem('username'));
      this.currentRole.set(localStorage.getItem('role'));
    }
  }

  register(request: RegisterRequest): Observable<string> {
    return this.http.post(`${this.apiUrl}/register`, request, { responseType: 'text' });
  }

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, request).pipe(
      tap(response => this.storeSession(response))
    );
  }

  logout(): void {
    if (this.isBrowser) {
      localStorage.removeItem('token');
      localStorage.removeItem('username');
      localStorage.removeItem('role');
    }
    this.currentUsername.set(null);
    this.currentRole.set(null);
  }

  isLoggedIn(): boolean {
    return this.isBrowser && !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return this.isBrowser ? localStorage.getItem('token') : null;
  }

  private storeSession(response: AuthResponse): void {
    if (this.isBrowser) {
      localStorage.setItem('token', response.token);
      localStorage.setItem('username', response.username);
      localStorage.setItem('role', response.role);
    }
    this.currentUsername.set(response.username);
    this.currentRole.set(response.role);
  }
}
