import { Injectable, signal, computed } from '@angular/core';
import { CartItem } from '../models/cart-item.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private items = signal<CartItem[]>([]);

  cartItems = this.items.asReadonly();

  totalItems = computed(() =>
    this.items().reduce(
      (total, item) => total + item.quantity,
      0
    )
  );

  totalPrice = computed(() =>
    this.items().reduce(
      (total, item) => total + item.price * item.quantity,
      0
    )
  );

  addToCart(product: CartItem): void {

    this.items.update(currentItems => {

      const existingItem = currentItems.find(
        item => item.productId === product.productId
      );

      if (existingItem) {

        return currentItems.map(item =>
          item.productId === product.productId
            ? { ...item, quantity: item.quantity + product.quantity }
            : item
        );

      }

      return [...currentItems, product];

    });

  }

  removeFromCart(productId: number): void {

    this.items.update(currentItems =>
      currentItems.filter(
        item => item.productId !== productId
      )
    );

  }

  updateQuantity(productId: number, quantity: number): void {

    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    this.items.update(currentItems =>
      currentItems.map(item =>
        item.productId === productId
          ? { ...item, quantity }
          : item
      )
    );

  }

  clearCart(): void {
    this.items.set([]);
  }

}