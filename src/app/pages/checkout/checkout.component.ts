
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item.model';

interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  email: string;
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  createdAt: Date;
}

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent {

  private cartService = inject(CartService);

  cartItems = this.cartService.cartItems;
  totalItems = this.cartService.totalItems;
  totalPrice = this.cartService.totalPrice;

  firstName = signal('');
  lastName = signal('');
  email = signal('');
  phone = signal('');
  street = signal('');
  houseNumber = signal('');
  postalCode = signal('');
  city = signal('');

  orderPlaced = signal(false);
  validationErrors = signal<string[]>([]);
  orderConfirmation = signal<OrderConfirmation | null>(null);

  placeOrder(): void {

    const errors: string[] = [];
  
    // First Name
    if (!this.firstName().trim()) {
      errors.push('First Name is required.');
    }
  
    // Last Name
    if (!this.lastName().trim()) {
      errors.push('Last Name is required.');
    }
  
    // Email
    const email = this.email().trim();
    const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;
  
    if (!email) {
      errors.push('Email Address is required.');
    } else if (!emailPattern.test(email)) {
      errors.push('Please enter a valid email address.');
    }
  
    // Phone
    const phone = this.phone().trim();
    const phonePattern = /^[+]?[\d\s()-]{7,20}$/;
  
    if (!phone) {
      errors.push('Phone Number is required.');
    } else if (!phonePattern.test(phone)) {
      errors.push('Please enter a valid phone number.');
    }
  
    // Address
    if (!this.street().trim()) {
      errors.push('Street is required.');
    }
  
    if (!this.houseNumber().trim()) {
      errors.push('House Number is required.');
    }
  
    if (!this.postalCode().trim()) {
      errors.push('Postal Code is required.');
    }
  
    if (!this.city().trim()) {
      errors.push('City is required.');
    }
  
    // Cart
    if (this.cartItems().length === 0) {
      errors.push('Your shopping cart is empty.');
    }
  
    this.validationErrors.set(errors);
  
    if (errors.length > 0) {
      return;
    }
  
    this.validationErrors.set(errors);

    if (errors.length > 0) return;
    
    // Create an order snapshot
    const order: OrderConfirmation = {
      orderNumber: `MS-${Date.now()}`,
      customerName: `${this.firstName().trim()} ${this.lastName().trim()}`,
      email: this.email().trim(),
      items: this.cartItems().map(item => ({ ...item })),
      totalItems: this.totalItems(),
      totalPrice: this.totalPrice(),
      createdAt: new Date()
    };
    
    // Store order confirmation
    this.orderConfirmation.set(order);
    
    // Clear shopping cart
    this.cartService.clearCart();
    
    // Show success message
    this.orderPlaced.set(true);
  }
  
}
