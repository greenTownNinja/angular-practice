import { Component } from '@angular/core';
import { CartControlsComponent } from '../cart-controls/cart-controls.component';
import { CartSummaryComponent } from '../cart-summary/cart-summary.component';

@Component({
  selector: 'app-services-demo',
  standalone: true,
  imports: [CartControlsComponent, CartSummaryComponent],
  templateUrl: './services-demo.component.html',
  styleUrl: './services-demo.component.css',
})
export class ServicesDemoComponent {}
