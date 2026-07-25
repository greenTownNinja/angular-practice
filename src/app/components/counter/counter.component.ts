import { Component } from '@angular/core';

/**
 * MODULE 1.3 — Event Binding
 *
 * EVENT BINDING  (event)="handler($event)"
 *   Listens to a DOM event and runs a class method when it fires.
 *   The parentheses are the signal: "(click)", "(input)", "(keydown)", etc.
 *
 *   $event — Angular passes the native DOM event object automatically.
 *   You can use it or ignore it depending on whether you need event data.
 *
 * Common events:
 *   (click)       → button / any element click
 *   (input)       → fires on every keystroke in an input
 *   (change)      → fires when input loses focus with a changed value
 *   (keydown.enter) → fires only on Enter key (Angular key filter shorthand)
 *   (mouseenter) / (mouseleave) → hover
 *   (submit)      → form submission
 */
@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css',
})
export class CounterComponent {
  // ── counter state ──────────────────────────────
  count = 0;
  step = 1;

  increment(): void {
    this.count += this.step;
  }

  decrement(): void {
    this.count -= this.step;
  }

  reset(): void {
    this.count = 0;
  }

  // ── input event demo ───────────────────────────
  // $event is the native InputEvent; target.value gives the typed string.
  liveText = '';

  onInput(event: Event): void {
    this.liveText = (event.target as HTMLInputElement).value;
  }

  // ── keydown filter demo ────────────────────────
  lastKey = '';

  onKey(event: Event): void {
    this.lastKey = (event as KeyboardEvent).key;
  }
}
