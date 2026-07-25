import { Component, DestroyRef, inject, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { catchError, debounceTime, distinctUntilChanged, finalize, map, of, switchMap } from 'rxjs';
import { WordSuggestion, WordSuggestService } from '../../services/word-suggest.service';

@Component({
  selector: 'app-typeahead',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './typeahead.component.html',
  styleUrl: './typeahead.component.css',
})
export class TypeaheadComponent {
  private wordSuggestService = inject(WordSuggestService);
  private destroyRef = inject(DestroyRef);

  searchTerm = signal('');
  results = signal<WordSuggestion[]>([]);
  loading = signal(false);
  error = signal('');

  constructor() {
    const search$ = toObservable(this.searchTerm).pipe(
      map((term) => term.trim()),
      debounceTime(400), // wait for a pause in typing
      distinctUntilChanged(), // skip re-firing the same term twice in a row
      switchMap((term) => {
        this.error.set('');

        if (term.length < 2) {
          this.results.set([]);
          return of(null);
        }

        this.loading.set(true);
        // switchMap cancels the previous HTTP request if a newer term arrives first.
        return this.wordSuggestService.search(term).pipe(
          catchError(() => {
            this.error.set(`Request failed for "${term}"`);
            return of([] as WordSuggestion[]);
          }),
          finalize(() => this.loading.set(false)),
        );
      }),
    );

    const sub = search$.subscribe((words) => {
      if (words) this.results.set(words);
    });
    this.destroyRef.onDestroy(() => sub.unsubscribe());
  }
}
