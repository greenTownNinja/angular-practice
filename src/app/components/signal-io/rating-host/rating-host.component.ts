import { Component, signal } from '@angular/core';
import { RatingCardComponent } from '../rating-card/rating-card.component';

/**
 * MODULE 2.2 — Signal Inputs / Outputs  (PARENT component)
 *
 * The parent uses signals for its own state too.
 * [(rating)] uses model() two-way binding — parent's signal stays in sync
 * with the child's internal model signal automatically.
 */
@Component({
  selector: 'app-rating-host',
  standalone: true,
  imports: [RatingCardComponent],
  templateUrl: './rating-host.component.html',
  styleUrl: './rating-host.component.css',
})
export class RatingHostComponent {
  // Parent state as plain signals
  courseRating  = signal(0);
  mentorRating  = signal(0);
  contentRating = signal(0);
  lastHovered   = signal(0);

  // Computed average from all three rating signals
  // Updates automatically whenever any rating changes.
  // (We'll cover computed() more in Module 5.1)
  get average(): string {
    const avg = (this.courseRating() + this.mentorRating() + this.contentRating()) / 3;
    return avg > 0 ? avg.toFixed(1) : '—';
  }

  onHovered(star: number): void {
    this.lastHovered.set(star);
  }
}
