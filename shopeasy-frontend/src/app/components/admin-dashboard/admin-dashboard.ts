import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Product, ProductService } from '../../services/product';
import { User, UserService } from '../../services/user';
import { ProductForm } from '../product-form/product-form';
import { CategoryUppercasePipe } from '../../pipes/category-uppercase-pipe';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CurrencyPipe, ProductForm, CategoryUppercasePipe],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard implements OnInit {
  products: Product[] = [];
  users: User[] = [];
  selectedProduct: Product | null = null;
  statusMessage = '';

  constructor(
    private productService: ProductService,
    public userService: UserService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.productService.getProducts().subscribe((data) => {
      this.products = data;
      this.cdr.detectChanges();
    });
    this.userService.getAllUsers().subscribe((data) => {
      this.users = data;
      this.cdr.detectChanges();
    });
  }

  handleSaveProduct(product: Product): void {
    if (product.id) {
      this.productService.updateProduct(product.id, product).subscribe({
        next: () => {
          this.statusMessage = 'Product updated successfully!';
          this.selectedProduct = null;
          this.loadData();
        },
        error: (err) => alert(err.error?.message || 'Update failed')
      });
    } else {
      this.productService.addProduct(product).subscribe({
        next: () => {
          this.statusMessage = 'Product added successfully!';
          this.loadData();
        },
        error: (err) => alert(err.error?.message || 'Add failed')
      });
    }
  }

  editProduct(product: Product): void {
    this.selectedProduct = { ...product };
  }

  deleteProduct(id: number | undefined): void {
    if (!id) return;
    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.statusMessage = 'Product deleted successfully!';
        this.loadData();
      },
      error: (err) => alert(err.error?.message || 'Delete failed')
    });
  }
}