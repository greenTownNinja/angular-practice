import { Component, OnDestroy, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import {
  BehaviorSubject,
  Observable,
  Subject,
  Subscription,
  debounceTime,
  delay,
  filter,
  interval,
  map,
  of,
  startWith,
  switchMap,
  take,
} from 'rxjs';

@Component({
  selector: 'app-rxjs-basics',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './rxjs-basics.component.html',
  styleUrl: './rxjs-basics.component.css',
})
export class RxjsBasicsComponent implements OnDestroy {
  // A) Plain Observable — cold, does nothing until subscribed; a Subscription is the
  // handle you must clean up (here manually, plus on destroy as a safety net).
  ticks = signal(0);
  running = signal(false);
  private ticker$ = interval(1000).pipe(map((n) => n + 1));
  private tickerSub?: Subscription;

  start(): void {
    if (this.tickerSub) return;
    this.running.set(true);
    this.tickerSub = this.ticker$.subscribe((n) => this.ticks.set(n));
  }

  stop(): void {
    this.tickerSub?.unsubscribe();
    this.tickerSub = undefined;
    this.running.set(false);
  }

  // B) Subject — no memory of past values. A subscriber only gets what's emitted
  // *after* it subscribes, unlike BehaviorSubject below.
  private eventBus = new Subject<string>();
  logA = signal<string[]>([]);
  logB = signal<string[]>([]);
  lateSubscribed = signal(false);
  private subA: Subscription;
  private subB?: Subscription;

  constructor() {
    this.subA = this.eventBus.subscribe((msg) => this.logA.update((log) => [msg, ...log]));
  }

  emitEvent(): void {
    this.eventBus.next(`event @ ${new Date().toLocaleTimeString()}`);
  }

  subscribeLate(): void {
    if (this.subB) return;
    this.lateSubscribed.set(true);
    this.subB = this.eventBus.subscribe((msg) => this.logB.update((log) => [msg, ...log]));
  }

  // C) BehaviorSubject — always holds a current value, and replays it immediately
  // to anyone who subscribes, even late.
  private colorSubject = new BehaviorSubject<string>('blue');
  currentColor = signal(this.colorSubject.value);
  lateColorSnapshot = signal<string | null>(null);

  private colorSub = this.colorSubject.subscribe((c) => this.currentColor.set(c));

  setColor(color: string): void {
    this.colorSubject.next(color);
  }

  subscribeLateToColor(): void {
    // take(1): grab just the replayed current value, then auto-unsubscribe.
    this.colorSubject.pipe(take(1)).subscribe((c) => {
      this.lateColorSnapshot.set(`new subscriber immediately got "${c}" — no next() call needed`);
    });
  }

  // D) Operators: debounceTime, map, filter, switchMap — the classic search pipeline shape.
  private catalog = ['Angular', 'React', 'Vue', 'Svelte', 'Solid', 'Ember', 'Backbone', 'Preact'];
  private search$ = new Subject<string>();

  results$: Observable<string[]> = this.search$.pipe(
    debounceTime(300), // wait for a pause in typing
    map((term) => term.trim()), // normalize
    filter((term) => term.length === 0 || term.length >= 2), // ignore 1-char noise, but allow clearing
    switchMap((term) => (term.length === 0 ? of([]) : this.fakeSearch(term.toLowerCase()))),
    startWith([]),
  );

  onSearchInput(value: string): void {
    this.search$.next(value);
  }

  // Simulated network call (artificial delay) — switchMap cancels this if a newer term
  // arrives before it resolves, so only the latest search's results ever land.
  private fakeSearch(term: string): Observable<string[]> {
    const matches = this.catalog.filter((item) => item.toLowerCase().includes(term));
    return of(matches).pipe(delay(400));
  }

  ngOnDestroy(): void {
    this.stop();
    this.subA.unsubscribe();
    this.subB?.unsubscribe();
    this.colorSub.unsubscribe();
  }
}
