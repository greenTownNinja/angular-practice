import { Injectable, signal } from '@angular/core';

export interface LogEntry {
  time: string;
  message: string;
  kind: 'info' | 'error';
}

// Interceptors are plain functions, but they can inject() services — this one collects
// their output so the demo component can render what the interceptors did.
@Injectable({ providedIn: 'root' })
export class HttpLogService {
  private readonly _entries = signal<LogEntry[]>([]);
  entries = this._entries.asReadonly();

  add(message: string, kind: LogEntry['kind'] = 'info'): void {
    const time = new Date().toLocaleTimeString();
    this._entries.update((entries) => [{ time, message, kind }, ...entries]);
  }

  clear(): void {
    this._entries.set([]);
  }
}
