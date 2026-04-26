import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Pledge {
  id: number;
  userId: number;
  treeId: number;
  quantity: number;
  date: string;
  status: string;
  expiryDate?: string;
}

export interface UserPledge extends Pledge {
  treeName: string;
  species: string;
  location: string;
}

@Injectable({ providedIn: 'root' })
export class PledgeService {
  private api = 'http://localhost:8080/api/pledges';

  constructor(private http: HttpClient) {}

  getAllPledges(): Observable<Pledge[]> {
    return this.http.get<Pledge[]>(this.api);
  }

  getPledgeById(id: number): Observable<Pledge> {
    return this.http.get<Pledge>(`${this.api}/${id}`);
  }

  getUserPledges(userId: number): Observable<UserPledge[]> {
    return this.http.get<UserPledge[]>(`${this.api}/user/${userId}`);
  }

  createPledge(pledge: Partial<Pledge>): Observable<Pledge> {
    return this.http.post<Pledge>(this.api, pledge);
  }

  updatePledge(id: number, pledge: Partial<Pledge>): Observable<Pledge> {
    return this.http.put<Pledge>(`${this.api}/${id}`, pledge);
  }

  deletePledge(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }

  completePledge(id: number): Observable<Pledge> {
    return this.http.patch<Pledge>(`${this.api}/${id}/complete`, {});
  }

  cancelPledge(id: number): Observable<Pledge> {
    return this.http.patch<Pledge>(`${this.api}/${id}/cancel`, {});
  }
}
