import { Component, ViewChild, signal } from '@angular/core';
import { TickerComponent } from './ticker/ticker.component';

@Component({
  selector: 'app-manual-cd',
  standalone: true,
  imports: [TickerComponent],
  templateUrl: './manual-cd.component.html',
  styleUrl: './manual-cd.component.css',
})
export class ManualCdComponent {
  @ViewChild(TickerComponent) ticker!: TickerComponent;

  unrelatedClicks = signal(0);

  onUnrelatedClick(): void {
    this.unrelatedClicks.update((n) => n + 1);
  }

  renderNow(): void {
    this.ticker.renderNow();
  }

  detach(): void {
    this.ticker.detach();
  }

  reattach(): void {
    this.ticker.reattach();
  }
}
