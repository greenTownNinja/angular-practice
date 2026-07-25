import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  NgZone,
  OnDestroy,
  OnInit,
  inject,
} from '@angular/core';

@Component({
  selector: 'app-ticker',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ticker.component.html',
  styleUrl: './ticker.component.css',
})
export class TickerComponent implements OnInit, OnDestroy {
  private cdr = inject(ChangeDetectorRef);
  private ngZone = inject(NgZone);

  // Plain fields, not signals — deliberately, so nothing about them is "reactive"
  // to Angular on its own. Everything visible here only updates because we
  // explicitly tell the change detector to look.
  price = 100;
  rawUpdates = 0;
  renderCount = 0;
  attached = true;

  private feedInterval?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    // runOutsideAngular: Zone.js won't even notice this timer, so it can NEVER
    // trigger Angular change detection by itself — a real high-frequency feed
    // (websocket ticks, canvas frames) is exactly this shape.
    this.ngZone.runOutsideAngular(() => {
      this.feedInterval = setInterval(() => {
        this.price = +(this.price + (Math.random() - 0.5) * 2).toFixed(2);
        this.rawUpdates += 1;
      }, 100); // 10 updates/sec
    });
  }

  // Synchronously runs change detection on this component (and its children) right
  // now — unlike markForCheck(), which just schedules a check for the next tick,
  // this paints immediately.
  renderNow(): void {
    this.cdr.detectChanges();
    this.renderCount += 1;
  }

  // Removes this view from the CD tree Angular sweeps on every tick — ordinary
  // app-wide triggers (clicks, timers inside the zone) will skip straight past it.
  // Manual detectChanges() calls still work regardless of attach state.
  detach(): void {
    this.cdr.detach();
    this.attached = false;
    this.cdr.detectChanges(); // detach() doesn't block manual detectChanges() — paint the "Detached" label now
  }

  // Rejoins the normal CD tree.
  reattach(): void {
    this.cdr.reattach();
    this.attached = true;
    this.cdr.detectChanges();
  }

  ngOnDestroy(): void {
    clearInterval(this.feedInterval);
  }
}
