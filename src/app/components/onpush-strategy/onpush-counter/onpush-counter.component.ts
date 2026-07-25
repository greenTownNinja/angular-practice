import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DoCheck, Input, inject } from '@angular/core';

export interface CounterData {
  value: number;
}

@Component({
  selector: 'app-onpush-counter',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './onpush-counter.component.html',
  styleUrl: './onpush-counter.component.css',
})
export class OnpushCounterComponent implements DoCheck {
  @Input() data: CounterData = { value: 0 };

  private cdr = inject(ChangeDetectorRef);

  // Still counts real CD passes the same way as the default-strategy counter — the
  // difference is how *often* Angular decides to run one against this component at all.
  checks = 0;
  ngDoCheck(): void {
    this.checks += 1;
  }

  // OnPush skips checking unless something tells it to. markForCheck() is that
  // explicit "please check me" signal — e.g. what AsyncPipe calls under the hood.
  markDirty(): void {
    this.cdr.markForCheck();
  }
}
