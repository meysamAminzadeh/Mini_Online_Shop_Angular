
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { ProductService, Product } from '../../core/services/product.service';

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
  private productService = inject(ProductService);

  quantity = signal(1);
  addedToCart = signal(false);
  products = signal<Product[]>([]);

  product = computed(() => {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    return this.products().find(item => item.id === id);
  });

  constructor() {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products.set(
          products.filter(product => product.active)
        );
  
        console.log('Products loaded:', products);
      },
      error: (error) => {
        console.error('Error loading products:', error);
      }
    });
  }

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