import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Tree {
  id: number;
  name: string;
  species: string;
  description: string;
  location: string;
  pledges: number;
  image: string;
  available: boolean;
  nurseryId: number;
}

@Injectable({ providedIn: 'root' })
export class TreeService {
  private api = 'http://localhost:8080/api/trees';

  constructor(private http: HttpClient) {}

  getAllTrees(): Observable<Tree[]> {
    return this.http.get<Tree[]>(this.api);
  }

  getTreeById(id: number): Observable<Tree> {
    return this.http.get<Tree>(`${this.api}/${id}`);
  }

  getAvailableTrees(): Observable<Tree[]> {
    return this.http.get<Tree[]>(`${this.api}?available=true`);
  }

  searchTrees(query: string): Observable<Tree[]> {
    return this.http.get<Tree[]>(`${this.api}/search`, {
      params: { q: query },
    });
  }

  getTreesByNursery(nurseryId: number): Observable<Tree[]> {
    return this.http.get<Tree[]>(`${this.api}?nurseryId=${nurseryId}`);
  }
}
