
import { Component, computed, signal } from '@angular/core';
import { RouterLink} from '@angular/router';
import { CartService } from '../../services/cart.service';
import { ProductService, Product } from '../../core/services/product.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  searchTerm = signal('');
  selectedCategory = signal('All');

  categories = ['All', 'Technology', 'Home', 'Accessories'];
  products = signal<Product[]>([]);

  filteredProducts = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const category = this.selectedCategory();
  
    return this.products().filter(product => {
      const matchesSearch =
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term);
  
      const matchesCategory =
        category === 'All' ||
        product.category.toLowerCase() === category.toLowerCase();
  
      return matchesSearch && matchesCategory;
    });
  });

  constructor(
    public cartService: CartService,
    private productService: ProductService
  ) {
    console.log('HomeComponent initialized');
  
    this.productService.getProducts().subscribe({
      next: (products) => {
        console.log('Products received from Backend:', products);
        this.products.set(products);
      },
      error: (error) => {
        console.error('Error loading products:', error);
      }
    });
  }

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  addToCart(product: Product): void {
    this.cartService.addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      quantity: 1
    });
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }
}
