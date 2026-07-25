import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-alert-widget',
  standalone: true,
  template: `
    <div class="alert" [class]="kind">
      <span>{{ message }}</span>
      <button type="button" (click)="dismissed.emit()">×</button>
    </div>
  `,
  styles: [
    `
      .alert {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        padding: 0.5rem 0.75rem;
        border-radius: 6px;
      }
      .alert.info {
        background: #e3f2fd;
        color: #1565c0;
      }
      .alert.warning {
        background: #fff3e0;
        color: #e65100;
      }
      .alert.error {
        background: #fdecea;
        color: #c62828;
      }
      button {
        background: none;
        border: none;
        font-size: 1rem;
        cursor: pointer;
        color: inherit;
      }
    `,
  ],
})
export class AlertWidgetComponent {
  @Input() message = '';
  @Input() kind: 'info' | 'warning' | 'error' = 'info';
  @Output() dismissed = new EventEmitter<void>();
}
