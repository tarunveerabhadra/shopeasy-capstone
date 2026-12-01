import { Injectable } from '@angular/core';
import { Product } from './product';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private items: CartItem[] = [];

  addToCart(product: Product): void {
    const existing = this.items.find(item => item.product.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({ product, quantity: 1 });
    }
  }

  decreaseQuantity(productId: number | undefined): void {
    const existing = this.items.find(item => item.product.id === productId);
    if (existing) {
      if (existing.quantity > 1) {
        existing.quantity -= 1;
      } else {
        this.removeFromCart(productId);
      }
    }
  }

  removeFromCart(productId: number | undefined): void {
    this.items = this.items.filter(item => item.product.id !== productId);
  }

  getCartItems(): CartItem[] {
    return this.items;
  }

  getTotalAmount(): number {
    return this.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  getCartCount(): number {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  clearCart(): void {
    this.items = [];
  }
}