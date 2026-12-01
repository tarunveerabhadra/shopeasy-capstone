import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Product, ProductService } from '../../services/product';
import { UserService } from '../../services/user';
import { CartService } from '../../services/cart';
import { CategoryUppercasePipe } from '../../pipes/category-uppercase-pipe';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CurrencyPipe, FormsModule, CategoryUppercasePipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {
  products: Product[] = [];
  searchTerm = '';
  message = '';

  constructor(
    private productService: ProductService,
    public userService: UserService,
    private cartService: CartService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Failed to load products', err)
    });
  }

  get filteredProducts(): Product[] {
    if (!this.searchTerm.trim()) return this.products;
    return this.products.filter(p =>
      p.productName.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  addToCart(product: Product): void {
    if (!this.userService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.cartService.addToCart(product);
    this.message = `Added "${product.productName}" to cart!`;
    setTimeout(() => {
      this.message = '';
      this.cdr.detectChanges();
    }, 2000);
  }

  deleteProduct(id: number | undefined): void {
    if (!id) return;
    this.productService.deleteProduct(id).subscribe({
      next: () => this.loadProducts(),
      error: (err) => alert(err.error?.message || 'Delete failed')
    });
  }

  goToAdminEdit(): void {
    this.router.navigate(['/admin']);
  }
}