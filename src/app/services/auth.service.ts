import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

import { RegisterModel } from '../models/register.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly baseUrl = 'http://192.168.5.200:60776/api/General';

  constructor(
    private readonly http: HttpClient,
    private readonly router: Router,
    @Inject(PLATFORM_ID) private readonly platformId: Object
  ) {}

  login(credentials: {
    emailAddress: string;
    password: string;
  }): Observable<any> {
    return this.http.post(`${this.baseUrl}/Login`, credentials).pipe(
      tap((res: any) => {
        if (res.accessToken && isPlatformBrowser(this.platformId)) {
          localStorage.setItem('token', res.accessToken);
        }
      })
    );
  }

  register(data: RegisterModel): Observable<any> {
    return this.http.post(`${this.baseUrl}/Register`, data, {
      responseType: 'text',
    });
  }

  refreshToken(): Observable<any> {
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('token');
      return this.http.post(`${this.baseUrl}/RefreshToken`, { token });
    }
    // Kembalikan Observable kosong jika bukan di browser
    return new Observable((observer) => {
      observer.error('Cannot refresh token outside browser.');
    });
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('token');
    }
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return isPlatformBrowser(this.platformId)
      ? !!localStorage.getItem('token')
      : false;
  }

  getToken(): string | null {
    return isPlatformBrowser(this.platformId)
      ? localStorage.getItem('token')
      : null;
  }
}
