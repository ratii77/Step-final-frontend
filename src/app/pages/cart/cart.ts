import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css'],
})
export class Cart {
  private cart = inject(CartService);

  items: CartItem[] = [];

  constructor() {
    this.load();
  }

  load() {
    this.cart.getCart().subscribe({
      next: (items) => (this.items = items.value || []),
      error: () => (this.items = []),
    });
  }

  checkout() {
    this.cart.checkout().subscribe({
      next: () => {
        alert('Checkout successfully.');
        this.load();
      },
      error: () => alert('Failed to checkout'),
    });
  }

  updateQuantity(item: CartItem, quantity: number) {
    if (quantity < 1) return this.remove(item);
    this.cart.editItem(item.id, quantity).subscribe({
      next: () => this.load(),
      error: () => alert('Failed to update quantity'),
    });
  }

  remove(item: CartItem) {
    this.cart.deleteItem(item.id).subscribe({
      next: () => this.load(),
      error: () => alert('Failed to remove item'),
    });
  }

  total() {
    let sum = 0;
    this.items.forEach((e) => {
      sum += e.quantity * e.product.price;
    });
    return sum.toFixed(2);
  }
}
