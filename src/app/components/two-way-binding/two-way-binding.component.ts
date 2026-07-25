import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

/**
 * MODULE 1.4 — Two-way Binding
 *
 * TWO-WAY BINDING  [(ngModel)]="field"
 *   The "banana in a box" syntax — a combination of:
 *     [ngModel]="field"      → property binding (class → view)
 *     (ngModelChange)="field = $event" → event binding (view → class)
 *
 *   [(ngModel)] = both directions at once, staying in sync automatically.
 *
 * REQUIREMENTS:
 *   - Import FormsModule in the component's `imports` array.
 *   - The input must have a `name` attribute (needed for form tracking).
 *
 * WHEN TO USE:
 *   - Simple form inputs where you want instant sync without extra boilerplate.
 *   - For complex forms with validation, Reactive Forms (Module 6) is better.
 *
 * HOW IT WORKS UNDER THE HOOD:
 *   [(ngModel)]="username"  is sugar for:
 *   [ngModel]="username" (ngModelChange)="username = $event"
 */
@Component({
  selector: 'app-two-way-binding',
  standalone: true,
  imports: [FormsModule],   // ← required for ngModel
  templateUrl: './two-way-binding.component.html',
  styleUrl: './two-way-binding.component.css',
})
export class TwoWayBindingComponent {
  // Each field is kept in sync with its input automatically.
  username = 'Viswa';
  email = '';
  age = 25;
  favoriteColor = '#dd0031';
  agreeToTerms = false;
  preferredLevel = 'intermediate';

  get summary(): string {
    const agreed = this.agreeToTerms ? 'agreed' : 'not agreed';
    return `${this.username || '—'} | ${this.email || '—'} | Age ${this.age} | ${this.preferredLevel} | ${agreed}`;
  }
}
