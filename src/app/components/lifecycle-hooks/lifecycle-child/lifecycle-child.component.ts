import {
  AfterContentInit,
  AfterViewInit,
  Component,
  DoCheck,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';

@Component({
  selector: 'app-lifecycle-child',
  standalone: true,
  templateUrl: './lifecycle-child.component.html',
  styleUrl: './lifecycle-child.component.css',
})
export class LifecycleChildComponent
  implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterViewInit, OnDestroy
{
  @Input() value = 0;
  @Output() hook = new EventEmitter<string>();

  // Runs before ngOnInit (once per @Input-bound property) and again on every
  // subsequent change to that input — before ngOnInit even fires the first time.
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['value']) {
      const { previousValue, currentValue, firstChange } = changes['value'];
      this.hook.emit(`ngOnChanges: value ${previousValue} → ${currentValue} (first: ${firstChange})`);
    }
  }

  // Runs once, right after the first ngOnChanges.
  ngOnInit(): void {
    this.hook.emit('ngOnInit: component initialized');
  }

  // Runs on every change-detection pass — far more often than ngOnChanges, and even
  // when nothing actually changed. Angular can't tell you what changed, only that
  // it needs to check.
  ngDoCheck(): void {
    this.hook.emit('ngDoCheck: change detection ran');
  }

  // Runs once, after any projected <ng-content> has been initialized.
  ngAfterContentInit(): void {
    this.hook.emit('ngAfterContentInit: projected content ready');
  }

  // Runs once, after this component's own view (and its children's views) is initialized.
  ngAfterViewInit(): void {
    this.hook.emit('ngAfterViewInit: view (and child views) ready');
  }

  // Runs once, right before Angular destroys the component — the place to clean up
  // subscriptions, timers, etc.
  ngOnDestroy(): void {
    this.hook.emit('ngOnDestroy: component about to be destroyed');
  }
}
