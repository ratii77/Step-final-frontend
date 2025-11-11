import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface AppError {
  time: number;
  status?: number;
  url?: string;
  method?: string;
  message?: string;
  detail?: any;
}

@Injectable({ providedIn: 'root' })
export class ErrorService {
  private _errors = new BehaviorSubject<AppError[]>([]);
  readonly errors$ = this._errors.asObservable();

  add(e: AppError) {
    const arr = [e, ...this._errors.value].slice(0, 50);
    this._errors.next(arr);
    console.warn('Recorded app error', e);
  }

  clear() { this._errors.next([]); }
}
