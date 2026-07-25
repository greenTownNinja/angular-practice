import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

/**
 * MODULE 1.5 — Control Flow (Angular 17+ built-in syntax)
 *
 * Angular replaced structural directives (*ngIf, *ngFor, *ngSwitch) with
 * a native control flow syntax in Angular 17. It's faster, more readable,
 * and doesn't need CommonModule imported.
 *
 * @if (condition) { } @else if (condition) { } @else { }
 *   → Conditionally render a block. Replaces *ngIf / *ngIf + else.
 *
 * @for (item of list; track item.id) { } @empty { }
 *   → Loop over an array. `track` is REQUIRED — it tells Angular how to
 *     identify items for efficient DOM updates (like trackBy in old *ngFor).
 *     @empty renders when the array is empty.
 *
 * @switch (expr) { @case (val) { } @default { } }
 *   → Multi-branch conditional. Replaces [ngSwitch] / *ngSwitchCase.
 */
@Component({
  selector: 'app-control-flow',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './control-flow.component.html',
  styleUrl: './control-flow.component.css',
})
export class ControlFlowComponent {
  // ── @if demo ──────────────────────────────────────
  isLoggedIn = false;
  score = 27;

  // ── @for demo ─────────────────────────────────────
  skills = [
    { id: 1, name: 'Components', done: true },
    { id: 2, name: 'Data Binding', done: true },
    { id: 3, name: 'Event Binding', done: true },
    { id: 4, name: 'Two-way Binding', done: true },
    { id: 5, name: 'Control Flow', done: false },
    { id: 6, name: 'Pipes', done: false },
  ];
  newSkill = '';

  addSkill(): void {
    const name = this.newSkill.trim();
    if (!name) return;
    this.skills.push({ id: Date.now(), name, done: true });
    this.newSkill = '';
  }

  removeSkill(id: number): void {
    this.skills = this.skills.filter(s => s.id !== id);
  }

  // ── @switch demo ──────────────────────────────────
  selectedTab: 'home' | 'about' | 'contact' = 'home';
}
