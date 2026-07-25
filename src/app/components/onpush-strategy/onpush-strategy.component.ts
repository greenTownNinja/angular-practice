import { Component, ViewChild, signal } from '@angular/core';
import { CheckCounterComponent } from '../cd-basics/check-counter/check-counter.component';
import { CounterData, OnpushCounterComponent } from './onpush-counter/onpush-counter.component';

@Component({
  selector: 'app-onpush-strategy',
  standalone: true,
  imports: [CheckCounterComponent, OnpushCounterComponent],
  templateUrl: './onpush-strategy.component.html',
  styleUrl: './onpush-strategy.component.css',
})
export class OnpushStrategyComponent {
  @ViewChild(OnpushCounterComponent) onPushChild!: OnpushCounterComponent;

  unrelatedClicks = signal(0);
  data: CounterData = { value: 0 };

  onUnrelatedClick(): void {
    // Triggers a full tree walk. The default-strategy counter gets checked (again);
    // the OnPush counter does not — this click didn't originate inside it, and no
    // @Input reference of its changed.
    this.unrelatedClicks.update((n) => n + 1);
  }

  mutateInPlace(): void {
    // Same object, same reference — OnPush compares by reference (===), so as far
    // as it's concerned nothing happened. The DOM won't update even though the
    // underlying data did.
    this.data.value += 1;
  }

  replaceReference(): void {
    // A brand-new object — the reference differs, so OnPush notices and checks.
    this.data = { value: this.data.value + 1 };
  }

  forceCheck(): void {
    this.onPushChild.markDirty();
  }
}
