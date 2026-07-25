import { Component, input, output, computed, model } from '@angular/core';

/**
 * MODULE 2.2 — Signal Inputs / Outputs  (CHILD component)
 *
 * Angular 17.1+ introduced function-based alternatives to decorators:
 *
 *  input<T>()          replaces  @Input()
 *  input.required<T>() replaces  @Input({ required: true })
 *  output<T>()         replaces  @Output() + new EventEmitter<T>()
 *  model<T>()          replaces  @Input() + @Output() pair for two-way binding
 *
 * WHY USE THESE over decorators?
 *  - input() returns a SIGNAL — you can use it in computed() and effect().
 *  - Cleaner syntax — no need to import Input/Output/EventEmitter separately.
 *  - model() gives you built-in two-way binding without a matching EventEmitter.
 *  - Better type inference — required inputs are never undefined.
 *
 * READING input() values:
 *  In the class:    this.label()       ← call it like a function (it's a signal)
 *  In the template: {{ label() }}      ← same, call it
 *  computed:        computed(() => this.label().toUpperCase())
 */
@Component({
  selector: 'app-rating-card',
  standalone: true,
  imports: [],
  templateUrl: './rating-card.component.html',
  styleUrl: './rating-card.component.css',
})
export class RatingCardComponent {
  // ── input() — replaces @Input() ───────────────────────────
  label   = input.required<string>();       // required — no default
  maxStars = input<number>(5);              // optional with default value

  // ── model() — two-way bindable signal ─────────────────────
  // model() = input() + output() combined.
  // Parent can write: [(rating)]="myRating"   (banana-in-a-box)
  // or separately:    [rating]="val" (ratingChange)="val=$event"
  rating = model<number>(0);

  // ── computed() from an input signal ───────────────────────
  // Recomputes automatically whenever label() or rating() changes.
  summary = computed(() =>
    `${this.label()}: ${this.rating()} / ${this.maxStars()} stars`
  );

  // ── output() — replaces @Output() + EventEmitter ──────────
  // Fires when the user hovers a star (for preview effect).
  hovered = output<number>();

  // Internal hover state (not exposed to parent)
  hoveredStar = 0;

  setRating(star: number): void {
    this.rating.set(star);          // model() has .set() like a signal
  }

  onHover(star: number): void {
    this.hoveredStar = star;
    this.hovered.emit(star);        // output() has .emit() like EventEmitter
  }

  onLeave(): void {
    this.hoveredStar = 0;
  }

  // Helper — returns display fill for each star (filled/hovered/empty)
  starState(star: number): 'filled' | 'hovered' | 'empty' {
    if (star <= this.rating()) return 'filled';
    if (star <= this.hoveredStar) return 'hovered';
    return 'empty';
  }

  starsArray(): number[] {
    return Array.from({ length: this.maxStars() }, (_, i) => i + 1);
  }
}
