import { Component, inject } from '@angular/core';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-cart-summary',
  standalone: true,
  templateUrl: './cart-summary.component.html',
})
export class CartSummaryComponent {
  private cart = inject(CartService);

  items = this.cart.items;
  total = this.cart.total;
}
