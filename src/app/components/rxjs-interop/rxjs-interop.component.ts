import { AsyncPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { debounceTime, interval, map } from 'rxjs';

@Component({
  selector: 'app-rxjs-interop',
  standalone: true,
  imports: [AsyncPipe, FormsModule],
  templateUrl: './rxjs-interop.component.html',
  styleUrl: './rxjs-interop.component.css',
})
export class RxjsInteropComponent {
  // A) async pipe — bind an Observable straight into the template. Angular subscribes
  // when the view is created and unsubscribes automatically when it's destroyed.
  counter$ = interval(1000).pipe(map((n) => n + 1));

  // B) toSignal() — the same kind of Observable, but converted to a signal once, here
  // in the class. No pipe in the template, and it composes with computed() like any signal.
  private ticker$ = interval(1000).pipe(map((n) => n + 1));
  tickerSignal = toSignal(this.ticker$, { initialValue: 0 });
  tickerDoubled = computed(() => this.tickerSignal() * 2);

  // C) toObservable() — the reverse bridge: start from a signal (e.g. bound to an input
  // via ngModel), turn it into an Observable so RxJS operators (debounceTime, map, …) apply.
  searchTerm = signal('');
  private searchTerm$ = toObservable(this.searchTerm);

  // then bridge back to a signal so the template can just call a function, no async pipe needed.
  debouncedUpper = toSignal(
    this.searchTerm$.pipe(
      debounceTime(400),
      map((term) => term.toUpperCase()),
    ),
    { initialValue: '' },
  );
}
