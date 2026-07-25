import { Component, ElementRef, ViewChild, signal } from '@angular/core';
import { StopwatchComponent } from '../stopwatch/stopwatch.component';

@Component({
  selector: 'app-view-child-demo',
  standalone: true,
  imports: [StopwatchComponent],
  templateUrl: './view-child-demo.component.html',
  styleUrl: './view-child-demo.component.css',
})
export class ViewChildDemoComponent {
  greeting = signal('');

  // Access a native DOM element that only a template reference variable names.
  @ViewChild('focusTarget') focusTarget!: ElementRef<HTMLInputElement>;

  // Access the child component instance itself, to call its public methods/signals.
  @ViewChild(StopwatchComponent) stopwatch!: StopwatchComponent;

  greet(name: string): void {
    this.greeting.set(name ? `Hello, ${name}!` : '');
  }

  focusTheInput(): void {
    // Only possible via @ViewChild — the button lives outside the input's own template.
    this.focusTarget.nativeElement.focus();
  }

  start(): void {
    this.stopwatch.start();
  }

  pause(): void {
    this.stopwatch.pause();
  }

  reset(): void {
    this.stopwatch.reset();
  }
}
