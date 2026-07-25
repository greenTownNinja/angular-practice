import { Component, inject } from '@angular/core';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-cart-controls',
  standalone: true,
  templateUrl: './cart-controls.component.html',
})
export class CartControlsComponent {
  // Same singleton instance the sibling <app-cart-summary> injects — providedIn: 'root'
  // means one shared instance for the whole app, not one per component.
  private cart = inject(CartService);

  catalog = [
    { name: 'Coffee', price: 4 },
    { name: 'Bagel', price: 3 },
    { name: 'Muffin', price: 5 },
    { name: 'Tea', price: 1 },
  ];

  add(item: { name: string; price: number }): void {
    this.cart.add(item);
  }

  removeLast(): void {
    this.cart.removeLast();
  }

  clear(): void {
    this.cart.clear();
  }
}
