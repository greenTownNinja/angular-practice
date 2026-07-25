import { Component, ViewChild, ViewContainerRef, signal } from '@angular/core';
import { AlertWidgetComponent } from './widgets/alert-widget/alert-widget.component';
import { CounterWidgetComponent } from './widgets/counter-widget/counter-widget.component';

@Component({
  selector: 'app-dynamic-components',
  standalone: true,
  templateUrl: './dynamic-components.component.html',
  styleUrl: './dynamic-components.component.css',
})
export class DynamicComponentsComponent {
  // A bare anchor point in the template — nothing is declared inside it in the
  // template itself. Components get created into it entirely from the class.
  @ViewChild('host', { read: ViewContainerRef }) host!: ViewContainerRef;

  log = signal<string[]>([]);

  private addLog(message: string): void {
    this.log.update((entries) => [message, ...entries]);
  }

  showAlert(kind: 'info' | 'warning' | 'error'): void {
    this.host.clear();

    // createComponent instantiates the component class at runtime and inserts its
    // view into this container — no <app-alert-widget> tag exists anywhere.
    const ref = this.host.createComponent(AlertWidgetComponent);

    // setInput() is the supported way to feed @Input()s to a dynamically created
    // component — direct property assignment would skip Angular's change tracking.
    ref.setInput('message', `This is a ${kind} alert, created at runtime.`);
    ref.setInput('kind', kind);

    // The instance's @Output is a plain EventEmitter — subscribe like any Observable.
    ref.instance.dismissed.subscribe(() => {
      this.addLog('Alert dismissed by its own button — host reacted via the Output subscription.');
      this.host.clear();
    });

    this.addLog(`Created AlertWidgetComponent (${kind})`);
  }

  showCounter(): void {
    this.host.clear();
    const ref = this.host.createComponent(CounterWidgetComponent);
    ref.setInput('label', 'Runtime counter');
    this.addLog('Created CounterWidgetComponent');
  }

  clearHost(): void {
    this.host.clear();
    this.addLog('Cleared the host — destroys whatever component was in it.');
  }
}
