import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { tap, catchError, map } from 'rxjs/operators';

interface AuthResponse {
  token: string;
  fullName: string;
  role: string;
  id?: string;
  email?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';
  private loggedInSubject = new BehaviorSubject<boolean>(false);
  private userDataSubject = new BehaviorSubject<AuthResponse | null>(null);

  constructor(private http: HttpClient) {
    // Check and set initial logged-in state
    const hasToken = this.hasToken();
    this.loggedInSubject.next(hasToken);

    if (hasToken) {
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

  login(email: string, password: string): Observable<AuthResponse> {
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

  register(data: any): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, data).pipe(
      tap((res) => {
        localStorage.setItem('token', res.token);
        this.userDataSubject.next(res);
        this.loggedInSubject.next(true);
      }),
    );
  }

  logout(): void {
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

  getRoleSync(): string | null {
    const user = this.userDataSubject.value;
    return user?.role ?? null;
  }

  getUsername(): Observable<string | null> {
    return this.userData$.pipe(map((user) => user?.fullName ?? null));
  }

  getUserId(): Observable<string | null> {
    return this.userData$.pipe(map((user) => user?.id ?? null));
  }
}
