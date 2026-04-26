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

export interface AdminNursery {
  id: number;
  name: string;
  location: string;
  trees: number;
  manager: string;
  active: boolean;
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  private api = 'http://localhost:8080/api/admin';

  constructor(private http: HttpClient) {}

  getDashboardStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.api}/stats`);
  }

  getRecentActivity(): Observable<RecentActivity[]> {
    return this.http.get<RecentActivity[]>(`${this.api}/activity`);
  }

  // User Management
  getUsers(): Observable<AdminUser[]> {
    return this.http.get<AdminUser[]>(`${this.api}/users`);
  }

  getUserById(id: number): Observable<AdminUser> {
    return this.http.get<AdminUser>(`${this.api}/users/${id}`);
  }

  createUser(user: Partial<AdminUser>): Observable<AdminUser> {
    return this.http.post<AdminUser>(`${this.api}/users`, user);
  }

  updateUser(id: number, user: Partial<AdminUser>): Observable<AdminUser> {
    return this.http.put<AdminUser>(`${this.api}/users/${id}`, user);
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/users/${id}`);
  }

  // Tree Management
  getTrees(): Observable<AdminTree[]> {
    return this.http.get<AdminTree[]>(`${this.api}/trees`);
  }

  getTreeById(id: number): Observable<AdminTree> {
    return this.http.get<AdminTree>(`${this.api}/trees/${id}`);
  }

  createTree(tree: Partial<AdminTree>): Observable<AdminTree> {
    return this.http.post<AdminTree>(`${this.api}/trees`, tree);
  }

  updateTree(id: number, tree: Partial<AdminTree>): Observable<AdminTree> {
    return this.http.put<AdminTree>(`${this.api}/trees/${id}`, tree);
  }

  deleteTree(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/trees/${id}`);
  }

  // Pledge Management
  getPledges(): Observable<AdminPledge[]> {
    return this.http.get<AdminPledge[]>(`${this.api}/pledges`);
  }

  getPledgeById(id: number): Observable<AdminPledge> {
    return this.http.get<AdminPledge>(`${this.api}/pledges/${id}`);
  }

  updatePledge(
    id: number,
    pledge: Partial<AdminPledge>,
  ): Observable<AdminPledge> {
    return this.http.put<AdminPledge>(`${this.api}/pledges/${id}`, pledge);
  }

  deletePledge(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/pledges/${id}`);
  }

  // Nursery Management
  getNurseries(): Observable<AdminNursery[]> {
    return this.http.get<AdminNursery[]>(`${this.api}/nurseries`);
  }

  getNurseryById(id: number): Observable<AdminNursery> {
    return this.http.get<AdminNursery>(`${this.api}/nurseries/${id}`);
  }

  createNursery(nursery: Partial<AdminNursery>): Observable<AdminNursery> {
    return this.http.post<AdminNursery>(`${this.api}/nurseries`, nursery);
  }

  updateNursery(
    id: number,
    nursery: Partial<AdminNursery>,
  ): Observable<AdminNursery> {
    return this.http.put<AdminNursery>(`${this.api}/nurseries/${id}`, nursery);
  }

  deleteNursery(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/nurseries/${id}`);
  }
}
