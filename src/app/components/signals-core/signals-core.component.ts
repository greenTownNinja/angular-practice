import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-signals-core',
  standalone: true,
  templateUrl: './signals-core.component.html',
  styleUrl: './signals-core.component.css',
})
export class SignalsCoreComponent {
  // signal(): a writable reactive value. Read it by calling it — quantity().
  quantity = signal(1);
  unitPrice = signal(10);

  // computed(): derived, read-only, and cached. Re-runs only when a signal it
  // reads (quantity/unitPrice) changes — and only when something reads it.
  subtotal = computed(() => this.quantity() * this.unitPrice());
  discount = computed(() => (this.subtotal() > 50 ? this.subtotal() * 0.1 : 0));
  total = computed(() => this.subtotal() - this.discount());

  // A visible trail of when the effect fired.
  effectLog = signal<string[]>([]);

  constructor() {
    // effect(): runs side effects when the signals it reads change. It auto-tracks
    // dependencies — here it depends on total() (and transitively quantity/unitPrice).
    effect(
      () => {
        const line = `total is now $${this.total()} (qty ${this.quantity()} × $${this.unitPrice()})`;
        // Writing to a signal from an effect needs this opt-in, to be explicit about the cycle.
        this.effectLog.update((log) => [line, ...log].slice(0, 8));
      },
      { allowSignalWrites: true },
    );
  }

  // set(): replace the value outright.
  setPrice(value: number): void {
    this.unitPrice.set(value);
  }

  // update(): derive the next value from the current one.
  increment(): void {
    this.quantity.update((q) => q + 1);
  }

  decrement(): void {
    this.quantity.update((q) => Math.max(1, q - 1));
  }
}
