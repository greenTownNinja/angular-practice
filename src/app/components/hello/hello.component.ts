import { Component } from '@angular/core';

/**
 * MODULE 1.1 — Components & Templates
 *
 * A component = a TypeScript class + a template + styles, glued by the
 * @Component decorator. It is the fundamental building block of Angular UI.
 *
 * The 4 files the CLI generated for this component:
 *   - hello.component.ts   → the class (logic/data) + @Component metadata
 *   - hello.component.html → the template (what renders)
 *   - hello.component.css  → styles scoped ONLY to this component
 *   - (spec.ts skipped)    → unit tests (we used --skip-tests)
 */
@Component({
  // 'selector' is the custom HTML tag used to place this component elsewhere.
  selector: 'app-hello',
  // 'standalone: true' means no NgModule is needed — the modern Angular default.
  standalone: true,
  imports: [],
  templateUrl: './hello.component.html',
  styleUrl: './hello.component.css',
})
export class HelloComponent {
  // A public class field is directly available to the template.
  name = 'Viswa';
  framework = 'Angular 18';
}
