import { ChangeDetectionStrategy, Component, NgZone, OnDestroy, OnInit, inject, signal } from '@angular/core';

@Component({
  selector: 'app-zoneless-signals',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './zoneless-signals.component.html',
  styleUrl: './zoneless-signals.component.css',
})
export class ZonelessSignalsComponent implements OnInit, OnDestroy {
  private ngZone = inject(NgZone);

  // signal(), not a plain field — this is the whole point of the demo.
  price = signal(100);
  rawUpdates = signal(0);

  private feedInterval?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    // Same setup as the 7.4 ticker: runOutsideAngular means Zone.js never sees this
    // timer and can never trigger change detection because of it.
    this.ngZone.runOutsideAngular(() => {
      this.feedInterval = setInterval(() => {
        this.price.update((p) => +(p + (Math.random() - 0.5) * 2).toFixed(2));
        this.rawUpdates.update((n) => n + 1);
      }, 100);
    });
  }

  ngOnDestroy(): void {
    clearInterval(this.feedInterval);
  }
}
