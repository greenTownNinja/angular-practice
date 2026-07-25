import { NgOptimizedImage } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { ItemRowComponent, RowItem } from './item-row/item-row.component';
import { ExpensivePurePipe } from '../../pipes/expensive-pure.pipe';
import { ExpensiveImpurePipe } from '../../pipes/expensive-impure.pipe';

function countPrimesBelow(n: number): number {
  let count = 0;
  for (let i = 2; i < n; i++) {
    let isPrime = true;
    for (let d = 2; d * d <= i; d++) {
      if (i % d === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) count += 1;
  }
  return count;
}

@Component({
  selector: 'app-performance-demo',
  standalone: true,
  imports: [ItemRowComponent, ExpensivePurePipe, ExpensiveImpurePipe, NgOptimizedImage],
  templateUrl: './performance-demo.component.html',
  styleUrl: './performance-demo.component.css',
})
export class PerformanceDemoComponent {
  // A) track — same three items, shuffled together.
  items = signal<RowItem[]>([
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' },
  ]);

  shuffle(): void {
    this.items.update((items) => {
      const copy = [...items];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    });
  }

  // B) pure vs impure pipe — string literal never changes reference, so only the
  // impure pipe's call count should climb when we force unrelated CD passes.
  unrelatedClicks = signal(0);
  triggerCd(): void {
    this.unrelatedClicks.update((n) => n + 1);
  }
  get pureCalls() {
    return ExpensivePurePipe.callCount;
  }
  get impureCalls() {
    return ExpensiveImpurePipe.callCount;
  }

  // D) memoization via computed()
  n = signal(3000);
  computeCalls = 0;
  plainCalls = 0;

  primeCountMemo = computed(() => {
    this.computeCalls += 1;
    return countPrimesBelow(this.n());
  });

  primeCountPlain(): number {
    this.plainCalls += 1;
    return countPrimesBelow(this.n());
  }

  bumpN(): void {
    this.n.update((v) => v + 1);
  }
}
