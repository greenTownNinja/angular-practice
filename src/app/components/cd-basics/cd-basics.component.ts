import { Component, OnDestroy, signal } from '@angular/core';
import { CheckCounterComponent } from './check-counter/check-counter.component';

@Component({
  selector: 'app-cd-basics',
  standalone: true,
  imports: [CheckCounterComponent],
  templateUrl: './cd-basics.component.html',
  styleUrl: './cd-basics.component.css',
})
export class CdBasicsComponent implements OnDestroy {
  // Completely unrelated to <app-check-counter> below — no binding connects them.
  unrelatedClicks = signal(0);

  // A plain (non-signal) field, ticked by a *zone-patched* setInterval. Zone.js wraps
  // async APIs like setInterval/setTimeout/addEventListener/fetch/XHR — when any of
  // them fires, Zone tells Angular "something might have changed," and Angular runs a
  // full change-detection pass from the root, by default checking every component.
  tickCount = 0;
  private intervalId = setInterval(() => {
    this.tickCount += 1;
  }, 2000);

  onUnrelatedClick(): void {
    this.unrelatedClicks.update((n) => n + 1);
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }
}
