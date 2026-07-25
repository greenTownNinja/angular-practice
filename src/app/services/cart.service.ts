import { Injectable, computed, signal } from '@angular/core';

export interface CartItem {
  name: string;
  price: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<CartItem[]>([]);
  items = this._items.asReadonly();

  total = computed(() => this._items().reduce((sum, item) => sum + item.price, 0));

  add(item: CartItem): void {
    this._items.update((items) => [...items, item]);
  }

  removeLast(): void {
    this._items.update((items) => items.slice(0, -1));
  }

  clear(): void {
    this._items.set([]);
  }
}
