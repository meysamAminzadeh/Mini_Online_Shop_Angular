
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  available: boolean;
}

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent {

  private route = inject(ActivatedRoute);
  private cartService = inject(CartService);

  quantity = signal(1);
  addedToCart = signal(false);

  products: Product[] = [
    {
      id: 1,
      name: 'Wireless Headphones',
      description: 'Experience rich, balanced sound with comfortable wireless listening. Designed for everyday use, work and travel.',
      price: 89.99,
      category: 'Technology',
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000',
      available: true
    },
    {
      id: 2,
      name: 'Modern Desk Chair',
      description: 'Bring comfort and simplicity to your workspace with a modern chair design.',
      price: 249,
      category: 'Home',
      imageUrl: 'https://images.unsplash.com/photo-1505843490701-5be5d1b3e8c9?w=1000',
      available: true
    },
    {
      id: 3,
      name: 'Minimal Desk Lamp',
      description: 'A minimalist lamp that creates a warm atmosphere for your workspace.',
      price: 59.90,
      category: 'Home',
      imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=1000',
      available: true
    },
    {
      id: 4,
      name: 'Classic Wristwatch',
      description: 'A timeless accessory combining elegant design and everyday functionality.',
      price: 129,
      category: 'Accessories',
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000',
      available: true
    }
  ];

  product = computed(() => {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    return this.products.find(item => item.id === id);
  });

  addToCart(): void {
    const product = this.product();

    if (!product) {
      console.error('Product not found!');
      return;
    }

    this.cartService.addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      quantity: this.quantity()
    });

    this.addedToCart.set(true);
  }

  increaseQuantity(): void {
    this.quantity.update(value => value + 1);
  }

  decreaseQuantity(): void {
    this.quantity.update(value => Math.max(1, value - 1));
  }
}