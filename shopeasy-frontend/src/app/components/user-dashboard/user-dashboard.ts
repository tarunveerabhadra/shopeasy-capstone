import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Product, ProductService } from '../../services/product';
import { UserService } from '../../services/user';
import { CartService } from '../../services/cart';
import { CategoryUppercasePipe } from '../../pipes/category-uppercase-pipe';

interface OrderRecord {
  id: number;
  date: string;
  itemsCount: number;
  total: number;
  status: string;
}

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CurrencyPipe, FormsModule, RouterLink, CategoryUppercasePipe],
  templateUrl: './user-dashboard.html',
  styleUrl: './user-dashboard.css'
})
export class UserDashboard implements OnInit {
  products: Product[] = [];
  wishlist: Product[] = [];
  orders: OrderRecord[] = [];
  activeSection: 'overview' | 'wishlist' | 'orders' | 'community' | 'help' | 'settings' = 'overview';

  searchTerm = '';
  selectedCategory = 'All';
  toastMessage = '';
  shippingFee = 40;
  deliveryAddress = '22 Cocoa Street, Sweet Plaza, Vijayawada';

  constructor(
    private productService: ProductService,
    public userService: UserService,
    public cartService: CartService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe((data) => {
      this.products = data;
      this.cdr.detectChanges();
    });
  }

  get categories(): string[] {
    const unique = new Set(this.products.map(p => p.category));
    return ['All', ...Array.from(unique)];
  }

  get filteredProducts(): Product[] {
    return this.products.filter(p => {
      const matchesSearch =
        !this.searchTerm.trim() ||
        p.productName.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesCategory =
        this.selectedCategory === 'All' || p.category === this.selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }

  getSweetImage(product: Product): string {
    const text = `${product.productName} ${product.category}`.toLowerCase();
    if (text.includes('truffle') || text.includes('praline')) {
      return 'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=400&q=80';
    }
    if (text.includes('gumm') || text.includes('bear')) {
      return 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=400&q=80';
    }
    if (text.includes('fudge') || text.includes('caramel')) {
      return 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=400&q=80';
    }
    if (text.includes('lollipop') || text.includes('hard candy') || text.includes('strawberry')) {
      return 'https://images.unsplash.com/photo-1575224300306-1b8da36134ec?auto=format&fit=crop&w=400&q=80';
    }
    if (text.includes('milk')) {
      return 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=400&q=80';
    }
    if (text.includes('bark') || text.includes('almond') || text.includes('artisan')) {
      return 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=400&q=80';
    }
    if (text.includes('mint')) {
      return 'https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?auto=format&fit=crop&w=400&q=80';
    }
    return 'https://images.unsplash.com/photo-1542843137-8791a6904d14?auto=format&fit=crop&w=400&q=80';
  }

  toggleWishlist(product: Product): void {
    const exists = this.wishlist.some(p => p.id === product.id);
    if (exists) {
      this.wishlist = this.wishlist.filter(p => p.id !== product.id);
      this.showToast(`Removed "${product.productName}" from wishlist.`);
    } else {
      this.wishlist.push(product);
      this.showToast(`Saved "${product.productName}" to wishlist!`);
    }
  }

  isInWishlist(productId: number | undefined): boolean {
    return this.wishlist.some(p => p.id === productId);
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.showToast(`Added "${product.productName}" to cart!`);
  }

  decreaseQty(productId: number | undefined): void {
    this.cartService.decreaseQuantity(productId);
  }

  payNow(): void {
    if (this.cartService.getCartItems().length === 0) {
      this.showToast('Your cart is empty! Add some chocolates first.');
      return;
    }
    const total = this.cartService.getTotalAmount() + this.shippingFee;
    this.orders.unshift({
      id: Math.floor(10000 + Math.random() * 90000),
      date: new Date().toLocaleDateString(),
      itemsCount: this.cartService.getCartCount(),
      total,
      status: 'Confirmed'
    });
    this.cartService.clearCart();
    this.showToast(`Order placed! Paid ₹${total.toFixed(2)}`);
  }

  logout(): void {
    this.userService.logout();
    this.cartService.clearCart();
    this.router.navigate(['/login']);
  }

  private showToast(msg: string): void {
    this.toastMessage = msg;
    this.cdr.detectChanges();
    setTimeout(() => {
      this.toastMessage = '';
      this.cdr.detectChanges();
    }, 2500);
  }
}