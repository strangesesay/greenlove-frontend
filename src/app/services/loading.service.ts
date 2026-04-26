import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public isLoading$ = this.loadingSubject.asObservable();

  private loadingCounters: Map<string, number> = new Map();

  constructor() {}

  show(key: string = 'default'): void {
    const count = this.loadingCounters.get(key) || 0;
    this.loadingCounters.set(key, count + 1);
    this.updateLoadingState();
  }

  hide(key: string = 'default'): void {
    const count = this.loadingCounters.get(key) || 0;
    if (count > 0) {
      this.loadingCounters.set(key, count - 1);
    }
    this.updateLoadingState();
  }

  clear(): void {
    this.loadingCounters.clear();
    this.loadingSubject.next(false);
  }

  private updateLoadingState(): void {
    let isLoading = false;
    for (const count of this.loadingCounters.values()) {
      if (count > 0) {
        isLoading = true;
        break;
      }
    }
    this.loadingSubject.next(isLoading);
  }
}
