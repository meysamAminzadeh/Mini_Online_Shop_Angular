import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-shopping-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './shopping-cart.component.html',
  styleUrl: './shopping-cart.component.css'
})
export class ShoppingCartComponent {

  private cartService = inject(CartService);

  cartItems = this.cartService.cartItems;

  totalItems = this.cartService.totalItems;

  totalPrice = this.cartService.totalPrice;

  increaseQuantity(productId: number): void {

    console.log('Increase clicked:', productId);
  
    const item = this.cartItems().find(
      item => item.productId === productId
    );
  
    console.log('Found item:', item);
  
    if (item) {
      this.cartService.updateQuantity(
        productId,
        item.quantity + 1
      );
    }
  
  }
  
  decreaseQuantity(productId: number): void {
  
    const item = this.cartItems().find(
      item => item.productId === productId
    );
  
    if (item) {
      this.cartService.updateQuantity(
        productId,
        item.quantity - 1
      );
    }
  
  }

  testClick(): void {
    alert('Click event is working!');
  }

}