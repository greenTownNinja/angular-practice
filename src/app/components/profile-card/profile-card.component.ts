import { Component } from '@angular/core';

/**
 * MODULE 1.2 — Interpolation & Property Binding
 *
 * INTERPOLATION  {{ expression }}
 *   Reads a class field (or any JS expression) and inserts its string value
 *   into the DOM as text. Safe — Angular HTML-escapes the value automatically.
 *
 * PROPERTY BINDING  [property]="expression"
 *   Sets a DOM property (not HTML attribute) to the result of an expression.
 *   Examples:
 *     [src]="avatarUrl"      → img.src = avatarUrl
 *     [alt]="name"           → img.alt = name
 *     [disabled]="isOffline" → button.disabled = isOffline
 *     [class.active]="isActive" → adds/removes CSS class
 *     [style.color]="themeColor" → sets inline style
 *
 *  KEY DISTINCTION: attributes are in HTML (set once at parse time),
 *  properties are live DOM state that Angular keeps in sync.
 */
@Component({
  selector: 'app-profile-card',
  standalone: true,
  imports: [],
  templateUrl: './profile-card.component.html',
  styleUrl: './profile-card.component.css',
})
export class ProfileCardComponent {
  // --- Data used for {{ interpolation }} ---
  name = 'Viswa';
  role = 'Angular Practitioner';
  bio = 'Practising Angular from basics to advanced concepts.';
  joinYear = 2024;

  // --- Data used for [property] binding ---
  avatarUrl = 'https://api.dicebear.com/8.x/initials/svg?seed=Viswa';
  websiteUrl = 'https://angular.dev';
  isVerified = true;
  isOffline = true;       // controls [disabled] on a button
  themeColor = '#dd0031';  // Angular red, used in [style.color]

  // A getter works in templates exactly like a plain field.
  get memberSince(): string {
    return `Member since ${this.joinYear}`;
  }
}
