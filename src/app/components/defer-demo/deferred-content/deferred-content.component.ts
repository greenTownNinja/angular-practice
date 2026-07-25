import { Component, Input } from '@angular/core';

// Stands in for "the expensive part" of a page — a real one might be a chart
// library, a rich editor, or anything else you don't want in the initial bundle.
@Component({
  selector: 'app-deferred-content',
  standalone: true,
  template: `
    <div class="content">
      Loaded! ({{ label }}) — this component's own JS chunk only downloaded once its
      <code>&#64;defer</code> block's trigger fired.
    </div>
  `,
  styles: [
    `
      .content {
        padding: 0.75rem 1rem;
        background: #e8f5e9;
        border: 1px solid #66bb6a;
        border-radius: 6px;
        color: #2e7d32;
      }
    `,
  ],
})
export class DeferredContentComponent {
  @Input() label = '';
}
