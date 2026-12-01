import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../../services/product';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductForm implements OnChanges {
  @Input() productToEdit: Product | null = null;
  @Output() saveProduct = new EventEmitter<Product>();
  @Output() cancelEdit = new EventEmitter<void>();

  product: Product = {
    productName: '',
    category: 'Dark Chocolate',
    price: 0,
    quantity: 0
  };

  errorMessage = '';

  ngOnChanges(): void {
    if (this.productToEdit) {
      this.product = { ...this.productToEdit };
    } else {
      this.resetForm();
    }
  }

  onSubmit(): void {
    this.errorMessage = '';

    if (!this.product.productName.trim()) {
      this.errorMessage = 'Product name cannot be empty.';
      return;
    }
    if (this.product.price <= 0) {
      this.errorMessage = 'Price must be greater than zero.';
      return;
    }
    if (this.product.quantity < 0) {
      this.errorMessage = 'Quantity cannot be negative.';
      return;
    }

    this.saveProduct.emit({ ...this.product });
    this.resetForm();
  }

  onCancel(): void {
    this.resetForm();
    this.cancelEdit.emit();
  }

  private resetForm(): void {
    this.product = { productName: '', category: 'Dark Chocolate', price: 0, quantity: 0 };
  }
}