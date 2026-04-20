import { Injectable, signal, computed, effect } from '@angular/core';
import { CartItem, Product } from '../models/product.model';

const STORAGE_KEY = 'ayuway.cart.v1';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<CartItem[]>(this.load());
  private readonly _drawerOpen = signal<boolean>(false);
  private readonly _recentAdd = signal<string | null>(null);

  readonly items = this._items.asReadonly();
  readonly isOpen = this._drawerOpen.asReadonly();
  readonly recentlyAdded = this._recentAdd.asReadonly();

  readonly count = computed(() =>
    this._items().reduce((sum, i) => sum + i.qty, 0)
  );

  readonly subtotal = computed(() =>
    this._items().reduce((sum, i) => sum + i.product.price * i.qty, 0)
  );

  readonly mrpTotal = computed(() =>
    this._items().reduce((sum, i) => sum + i.product.mrp * i.qty, 0)
  );

  readonly savings = computed(() => this.mrpTotal() - this.subtotal());

  constructor() {
    effect(() => {
      const items = this._items();
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch {
        /* swallow */
      }
    });
  }

  add(product: Product, qty = 1): void {
    this._items.update((items) => {
      const existing = items.find((i) => i.product.code === product.code);
      if (existing) {
        return items.map((i) =>
          i.product.code === product.code ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [...items, { product, qty }];
    });
    this._recentAdd.set(product.code);
    this.openDrawer();
    setTimeout(() => {
      if (this._recentAdd() === product.code) this._recentAdd.set(null);
    }, 1800);
  }

  remove(code: string): void {
    this._items.update((items) => items.filter((i) => i.product.code !== code));
  }

  increment(code: string): void {
    this._items.update((items) =>
      items.map((i) => (i.product.code === code ? { ...i, qty: i.qty + 1 } : i))
    );
  }

  decrement(code: string): void {
    this._items.update((items) =>
      items
        .map((i) => (i.product.code === code ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    );
  }

  clear(): void {
    this._items.set([]);
  }

  openDrawer(): void {
    this._drawerOpen.set(true);
  }

  closeDrawer(): void {
    this._drawerOpen.set(false);
  }

  toggleDrawer(): void {
    this._drawerOpen.update((v) => !v);
  }

  private load(): CartItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  }
}
