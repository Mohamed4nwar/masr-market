
import { Injectable } from '@angular/core';
import { Product } from './products';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly storageKey = 'masr-market-cart';

  items: CartItem[] = this.loadCart();

  private loadCart(): CartItem[] {
    try {
      return JSON.parse(
        localStorage.getItem(this.storageKey) || '[]'
      ) as CartItem[];
    } catch {
      return [];
    }
  }

  private save(): void {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.items)
    );
  }

  add(product: Product): void {
    const existing = this.items.find(
      item => item.product.id === product.id
    );

    if (existing) {
      existing.quantity++;
    } else {
      this.items.push({ product, quantity: 1 });
    }

    this.save();
  }

  increase(id: number): void {
    const item = this.items.find(
      item => item.product.id === id
    );

    if (item) {
      item.quantity++;
      this.save();
    }
  }

  decrease(id: number): void {
    const item = this.items.find(
      item => item.product.id === id
    );

    if (item) {
      item.quantity--;

      if (item.quantity <= 0) {
        this.remove(id);
      } else {
        this.save();
      }
    }
  }

  remove(id: number): void {
    this.items = this.items.filter(
      item => item.product.id !== id
    );

    this.save();
  }

  clear(): void {
    this.items = [];
    this.save();
  }

  get count(): number {
    return this.items.reduce(
      (total, item) => total + item.quantity, 0
    );
  }

  get total(): number {
    return this.items.reduce(
      (total, item) =>
        total + item.product.price * item.quantity, 0
    );
  }
}
