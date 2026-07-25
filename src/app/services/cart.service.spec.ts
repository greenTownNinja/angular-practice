import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';

describe('CartService', () => {
  let service: CartService;

  beforeEach(() => {
    // TestBed builds a fresh injector per test — providedIn: 'root' still resolves
    // through it, so each test gets its own CartService instance, not a shared one.
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });

  it('should be created with an empty cart', () => {
    expect(service).toBeTruthy();
    expect(service.items()).toEqual([]);
    expect(service.total()).toBe(0);
  });

  it('should add items and keep total() in sync (computed)', () => {
    service.add({ name: 'Coffee', price: 4 });
    service.add({ name: 'Bagel', price: 3 });

    expect(service.items().length).toBe(2);
    expect(service.total()).toBe(7);
  });

  it('should remove the last item', () => {
    service.add({ name: 'Coffee', price: 4 });
    service.add({ name: 'Bagel', price: 3 });

    service.removeLast();

    expect(service.items()).toEqual([{ name: 'Coffee', price: 4 }]);
    expect(service.total()).toBe(4);
  });

  it('removeLast() on an empty cart should not throw and should stay empty', () => {
    service.removeLast();
    expect(service.items()).toEqual([]);
  });

  it('should clear all items', () => {
    service.add({ name: 'Coffee', price: 4 });
    service.clear();

    expect(service.items()).toEqual([]);
    expect(service.total()).toBe(0);
  });
});
