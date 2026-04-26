import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface User {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
  location?: string;
  profileImage?: string;
  wantsToPledge: boolean;
  pledgeCount: number;
  createdAt: string;
  role: string;
}

export interface UserProfile extends User {
  bio?: string;
  website?: string;
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
  };
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private api = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {}

  getCurrentUser(): Observable<User> {
    return this.http.get<User>(`${this.api}/me`);
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.api}/${id}`);
  }

  getUserProfile(id: number): Observable<UserProfile> {
    return this.http.get<UserProfile>(`${this.api}/${id}/profile`);
  }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.api);
  }

  updateProfile(profile: Partial<UserProfile>): Observable<UserProfile> {
    return this.http.put<UserProfile>(`${this.api}/me`, profile);
  }

  updateUserProfile(
    id: number,
    profile: Partial<UserProfile>,
  ): Observable<UserProfile> {
    return this.http.put<UserProfile>(`${this.api}/${id}`, profile);
  }

  uploadProfileImage(file: File): Observable<{ imageUrl: string }> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<{ imageUrl: string }>(
      `${this.api}/me/upload-image`,
      formData,
    );
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }

  getUserStats(id: number): Observable<any> {
    return this.http.get<any>(`${this.api}/${id}/stats`);
  }
}
