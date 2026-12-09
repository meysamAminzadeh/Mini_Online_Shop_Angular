
import { Component, computed, signal } from '@angular/core';
import { RouterLink} from '@angular/router';
import { CartService } from '../../services/cart.service';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  badge?: string;
}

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

  products: Product[] = [
    {
      id: 1,
      name: 'Wireless Headphones',
      description: 'Premium sound for everyday life',
      price: 89.99,
      category: 'Technology',
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700',
      badge: 'Popular'
    },
    {
      id: 2,
      name: 'Modern Desk Chair',
      description: 'Comfort meets modern design',
      price: 249,
      category: 'Home',
      imageUrl: 'https://images.unsplash.com/photo-1505843490701-5be5d1b3e8c9?w=700'
    },
    {
      id: 3,
      name: 'Minimal Desk Lamp',
      description: 'A warm touch for your workspace',
      price: 59.90,
      category: 'Home',
      imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700',
      badge: 'New'
    },
    {
      id: 4,
      name: 'Classic Wristwatch',
      description: 'Timeless style, everyday elegance',
      price: 129,
      category: 'Accessories',
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700'
    }
  ];

  filteredProducts = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const category = this.selectedCategory();

    return this.products.filter(product => {
      const matchesSearch =
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term);

      const matchesCategory =
        category === 'All' || product.category === category;

      return matchesSearch && matchesCategory;
    });
  });

  constructor(public cartService: CartService) {}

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
