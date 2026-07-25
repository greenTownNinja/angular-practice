import { Component, DoCheck, Input } from '@angular/core';

@Component({
  selector: 'app-check-counter',
  standalone: true,
  templateUrl: './check-counter.component.html',
  styleUrl: './check-counter.component.css',
})
export class CheckCounterComponent implements DoCheck {
  @Input() label = '';

  // ngDoCheck fires exactly once per change-detection pass Angular runs against this
  // component — that's the correct place to count passes. (A getter read from the
  // template would be tempting, but templates get evaluated twice per pass in dev
  // mode — once for real, once to verify nothing changed — so a getter that mutates
  // state trips Angular's own "expression changed after checked" guard.)
  checks = 0;

  ngDoCheck(): void {
    this.checks += 1;
  }
}
