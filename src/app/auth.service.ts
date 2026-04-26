import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap, BehaviorSubject, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

interface AuthResponse {
  token: string;
  fullName: string;
  role: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';
  private loggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
  private userDataSubject = new BehaviorSubject<AuthResponse | null>(null);

  constructor(private http: HttpClient) {
    if (this.hasToken()) {
      this.loadUserData();
    }
  }

  private hasToken(): boolean {
    return !!localStorage.getItem('token');
  }

  private loadUserData(): void {
    this.http
      .get<AuthResponse>(`${this.apiUrl}/me`)
      .pipe(
        catchError(() => {
          this.logout();
          return of(null);
        }),
      )
      .subscribe((user) => {
        if (user) {
          this.userDataSubject.next(user);
        }
      });
  }

  get isLoggedInObservable(): Observable<boolean> {
    return this.loggedInSubject.asObservable();
  }

  get userData$(): Observable<AuthResponse | null> {
    return this.userDataSubject.asObservable();
  }

  login(email: string, password: string): Observable<any> {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/login`, { email, password })
      .pipe(
        tap((res) => {
          localStorage.setItem('token', res.token);
          this.userDataSubject.next(res);
          this.loggedInSubject.next(true);
        }),
      );
  }

  register(data: any): Observable<any> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, data).pipe(
      tap((res) => {
        localStorage.setItem('token', res.token);
        this.userDataSubject.next(res);
        this.loggedInSubject.next(true);
      }),
    );
  }

  logout() {
    localStorage.removeItem('token');
    this.userDataSubject.next(null);
    this.loggedInSubject.next(false);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getRole(): Observable<string | null> {
    return this.userData$.pipe(map((user) => user?.role ?? null));
  }

  getUsername(): Observable<string | null> {
    return this.userData$.pipe(
      tap((user) => console.log('User object:', user)),
      map((user) => user?.fullName ?? null),
      tap((username) => console.log('Extracted username:', username)),
    );
  }

  getRoleSync(): string | null {
    return this.userDataSubject.value?.role ?? null;
  }

  getUsernameSync(): string | null {
    return this.userDataSubject.value?.fullName ?? null;
  }
}
