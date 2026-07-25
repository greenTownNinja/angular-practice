import { Component, Input, signal } from '@angular/core';

export interface RowItem {
  id: number;
  name: string;
}

@Component({
  selector: 'app-item-row',
  standalone: true,
  template: `
    <div class="row" [class.expanded]="expanded()" (click)="expanded.set(!expanded())">
      {{ item.name }} <span class="tag">{{ expanded() ? 'expanded' : 'click me' }}</span>
    </div>
  `,
  styles: [
    `
      .row {
        padding: 0.4rem 0.6rem;
        border: 1px solid #ccc;
        border-radius: 4px;
        margin-bottom: 0.25rem;
        cursor: pointer;
        font-family: monospace;
        font-size: 0.85rem;
      }
      .row.expanded {
        background: #fff3e0;
        border-color: #f57c00;
      }
      .tag {
        color: #999;
        font-size: 0.75rem;
      }
    `,
  ],
})
export class ItemRowComponent {
  @Input({ required: true }) item!: RowItem;

  // Local UI state that has nothing to do with the @Input data — this is what
  // reveals the difference between tracking by identity vs by index. If Angular
  // reuses this component instance for the wrong data (because it tracked by
  // index), this signal's value stays behind while `item` changes underneath it.
  expanded = signal(false);
}
