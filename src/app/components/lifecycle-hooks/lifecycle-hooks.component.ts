import { Component, signal } from '@angular/core';
import { LifecycleChildComponent } from './lifecycle-child/lifecycle-child.component';

@Component({
  selector: 'app-lifecycle-hooks',
  standalone: true,
  imports: [LifecycleChildComponent],
  templateUrl: './lifecycle-hooks.component.html',
  styleUrl: './lifecycle-hooks.component.css',
})
export class LifecycleHooksComponent {
  showChild = signal(true);
  value = signal(0);
  log = signal<string[]>([]);
  private seq = 0;

  onHook(message: string): void {
    this.seq += 1;
    this.log.update((entries) => [`${this.seq}. ${message}`, ...entries]);
  }

  changeValue(): void {
    this.value.update((v) => v + 1);
  }

  toggleChild(): void {
    this.showChild.update((shown) => !shown);
  }

  clearLog(): void {
    this.log.set([]);
    this.seq = 0;
  }
}
