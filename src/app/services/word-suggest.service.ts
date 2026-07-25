import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface WordSuggestion {
  word: string;
  score: number;
}

// Datamuse's /sug endpoint is built for exactly this: word-completion-as-you-type,
// no API key, CORS-enabled.
@Injectable({ providedIn: 'root' })
export class WordSuggestService {
  private http = inject(HttpClient);

  search(prefix: string): Observable<WordSuggestion[]> {
    return this.http.get<WordSuggestion[]>('https://api.datamuse.com/sug', {
      params: { s: prefix, max: '8' },
    });
  }
}
