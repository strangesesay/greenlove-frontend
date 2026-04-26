import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface DashboardStats {
  totalUsers: number;
  treesPledged: number;
  nurseries: number;
  activePledges: number;
}

export interface RecentActivity {
  user: string;
  action: string;
  time: string;
  status: string;
}

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: string;
  pledges: number;
  joined: string;
  active: boolean;
}

export interface AdminTree {
  id: number;
  name: string;
  species: string;
  location: string;
  pledges: number;
  available: boolean;
}

export interface AdminPledge {
  id: number;
  user: string;
  tree: string;
  qty: number;
  date: string;
  status: string;
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  private api = 'http://localhost:8080/api/admin';

  constructor(private http: HttpClient) {}

  getStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.api}/stats`);
  }

  getRecentActivity(): Observable<RecentActivity[]> {
    return this.http.get<RecentActivity[]>(`${this.api}/activity`);
  }

  getUsers(): Observable<AdminUser[]> {
    return this.http.get<AdminUser[]>(`${this.api}/users`);
  }

  getTrees(): Observable<AdminTree[]> {
    return this.http.get<AdminTree[]>(`${this.api}/trees`);
  }

  getPledges(): Observable<AdminPledge[]> {
    return this.http.get<AdminPledge[]>(`${this.api}/pledges`);
  }
}
