import { Component, signal } from '@angular/core';
import { HighlightDirective } from '../../directives/highlight.directive';
import { UnlessDirective } from '../../directives/unless.directive';

@Component({
  selector: 'app-directives-demo',
  standalone: true,
  imports: [HighlightDirective, UnlessDirective],
  templateUrl: './directives-demo.component.html',
  styleUrl: './directives-demo.component.css',
})
export class DirectivesDemoComponent {
  maintenanceMode = signal(false);

  toggleMaintenance(): void {
    this.maintenanceMode.update((m) => !m);
  }
}
