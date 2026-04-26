import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Nursery {
  id: number;
  name: string;
  location: string;
  description: string;
  manager: string;
  email: string;
  phone: string;
  treeCount: number;
  active: boolean;
}

@Injectable({ providedIn: 'root' })
export class NurseryService {
  private api = 'http://localhost:8080/api/nurseries';

  constructor(private http: HttpClient) {}

  getAllNurseries(): Observable<Nursery[]> {
    return this.http.get<Nursery[]>(this.api);
  }

  getNurseryById(id: number): Observable<Nursery> {
    return this.http.get<Nursery>(`${this.api}/${id}`);
  }

  getActiveNurseries(): Observable<Nursery[]> {
    return this.http.get<Nursery[]>(`${this.api}?active=true`);
  }

  searchNurseries(query: string): Observable<Nursery[]> {
    return this.http.get<Nursery[]>(`${this.api}/search`, {
      params: { q: query },
    });
  }
}
