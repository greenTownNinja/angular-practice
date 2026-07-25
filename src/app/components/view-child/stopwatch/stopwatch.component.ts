import { Component, OnDestroy, signal } from '@angular/core';

@Component({
  selector: 'app-stopwatch',
  standalone: true,
  templateUrl: './stopwatch.component.html',
  styleUrl: './stopwatch.component.css',
})
export class StopwatchComponent implements OnDestroy {
  elapsedMs = signal(0);
  running = signal(false);

  private intervalId: ReturnType<typeof setInterval> | null = null;

  // Public API the parent will call directly through @ViewChild.
  start(): void {
    if (this.running()) return;
    this.running.set(true);
    const startedAt = Date.now() - this.elapsedMs();
    this.intervalId = setInterval(() => {
      this.elapsedMs.set(Date.now() - startedAt);
    }, 100);
  }

  pause(): void {
    this.running.set(false);
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  reset(): void {
    this.pause();
    this.elapsedMs.set(0);
  }

  ngOnDestroy(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
    }
  }
}
