import { Component } from '@angular/core';
import { DeferredContentComponent } from './deferred-content/deferred-content.component';

@Component({
  selector: 'app-defer-demo',
  standalone: true,
  imports: [DeferredContentComponent],
  templateUrl: './defer-demo.component.html',
  styleUrl: './defer-demo.component.css',
})
export class DeferDemoComponent {}
