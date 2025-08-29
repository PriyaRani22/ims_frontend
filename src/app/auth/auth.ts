import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, Inject } from '@angular/core';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user?: any;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:8085/api';
  private tokenKey = 'auth_token';
  private isAuthenticatedSubject: BehaviorSubject<boolean>;
  
  constructor(
    private http: HttpClient,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    // Mock authentication - accept any username with any numeric password
    const isNumericPassword = /^\d+$/.test(credentials.password);
    
    if (credentials.username && credentials.username.trim() !== '' && isNumericPassword) {
      const mockResponse: LoginResponse = {
        token: 'mock-jwt-token-' + Date.now(),
        user: { username: credentials.username }
      };
      this.setToken(mockResponse.token);
      this.isAuthenticatedSubject.next(true);
      return new Observable(observer => {
        setTimeout(() => {
          observer.next(mockResponse);
          observer.complete();
        }, 800); // Simulate network delay
      });
    }
    
    // Return error for invalid credentials
    return new Observable(observer => {
      setTimeout(() => {
        observer.error({
          error: { 
            message: 'Invalid credentials. Please enter any name and a numeric password.' 
          }
        });
      }, 500);
    });
  }

  logout(): void {
    this.removeToken();
    this.isAuthenticatedSubject.next(false);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem(this.tokenKey);
    }
    return null;
  }

  private setToken(token: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.tokenKey, token);
    }
  }

  private removeToken(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.tokenKey);
    }
  }

  private hasToken(): boolean {
    return !!this.getToken();
  }

  isAuthenticated(): Observable<boolean> {
    return this.isAuthenticatedSubject.asObservable();
  }

  isLoggedIn(): boolean {
    return this.hasToken();
  }
}
