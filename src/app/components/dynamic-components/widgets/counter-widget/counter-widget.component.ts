import { Component, Input, signal } from '@angular/core';

@Component({
  selector: 'app-counter-widget',
  standalone: true,
  template: `
    <div class="counter">
      <span>{{ label }}: {{ count() }}</span>
      <button type="button" (click)="count.set(count() + 1)">+1</button>
    </div>
  `,
  styles: [
    `
      .counter {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        border: 1px solid #ccc;
        border-radius: 6px;
        padding: 0.5rem 0.75rem;
        font-family: monospace;
      }
    `,
  ],
})
export class CounterWidgetComponent {
  @Input() label = 'Count';
  count = signal(0);
}
