import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CategoryService } from '../../services/category.service';
import { ProductService } from '../../services/product.service';
import { ReviewService } from '../../services/review.service';
import { Category, Product, Review } from '../../models';

@Component({
  selector: 'app-admin-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrls: ['./admin.css'],
})
export class Admin {
  private categoryService = inject(CategoryService);
  private productService = inject(ProductService);
  private reviewService = inject(ReviewService);

  categories: Category[] = [];
  products: Product[] = [];

  newCategory = '';

  prodTitle = '';
  prodPrice = 0;
  prodCategoryId = 0;
  prodImage = '';
  prodDescription = '';

  editingCategoryId: number | null = null;
  editCategoryName = '';

  visibleReviews: Record<number, boolean> = {};
  productReviews: Record<number, Review[]> = {};

  constructor() {
    this.load();
  }

  load() {
    this.categoryService
      .list()
      .subscribe({ next: (cs) => (this.categories = cs || []) });
    this.productService
      .list()
      .subscribe({ next: (ps) => (this.products = ps || []) });
  }

  createCategory() {
    if (!this.newCategory) return;
    this.categoryService.create(this.newCategory).subscribe({
      next: () => {
        this.newCategory = '';
        this.load();
      },
      error: () => alert('Failed to create category'),
    });
  }

  startEditCategory(c: Category) {
    this.editingCategoryId = c.id;
    this.editCategoryName = c.name;
  }

  saveEditCategory(c: Category) {
    if (!this.editingCategoryId) return;
    this.categoryService
      .edit(this.editingCategoryId, this.editCategoryName)
      .subscribe({
        next: () => {
          this.editingCategoryId = null;
          this.editCategoryName = '';
          this.load();
        },
        error: () => alert('Failed to edit category'),
      });
  }

  deleteCategory(id: number) {
    if (!confirm('Delete category?')) return;
    this.categoryService
      .delete(id)
      .subscribe({ next: () => this.load(), error: () => alert('Failed') });
  }

  createProduct() {
    const body: Partial<Product> = {
      title: this.prodTitle,
      description: this.prodDescription,
      price: Number(this.prodPrice) || 0,
      image: this.prodImage || null,
      categoryId: Number(this.prodCategoryId) || 0,
    } as Product;
    this.productService.create(body as Product).subscribe({
      next: () => {
        this.prodTitle = '';
        this.prodPrice = 0;
        this.prodCategoryId = 0;
        this.prodImage = '';
        this.prodDescription = '';
        this.load();
      },
      error: () => alert('Failed to create product'),
    });
  }

  editProduct(p: Product) {
    const title = prompt('Title', p.title || '');
    if (title == null) return;
    const priceStr = prompt('Price', String(p.price || 0));
    if (priceStr == null) return;
    const price = Number(priceStr);
    const body = { productId: p.id, title, price } as any;
    this.productService.edit(body).subscribe({
      next: () => this.load(),
      error: () => alert('Failed to edit product'),
    });
  }

  toggleReviews(p: Product) {
    const id = p.id || 0;
    this.visibleReviews[id] = !this.visibleReviews[id];
    if (this.visibleReviews[id]) {
      this.reviewService.getByProduct(id).subscribe({
        next: (rs) => (this.productReviews[id] = rs || []),
        error: () => (this.productReviews[id] = []),
      });
    }
  }

  editReview(r: Review, productId: number) {
    const newRateStr = prompt('Rating (1-5)', String(r.rate || 5));
    if (newRateStr == null) return;
    const newRate = Number(newRateStr);
    const newComment = prompt('Comment', r.content || '') ?? r.content;
    this.reviewService
      .edit({ reviewId: r.id || 0, rate: newRate, comment: newComment })
      .subscribe({
        next: () => {
          this.reviewService.getByProduct(productId).subscribe({
            next: (rs) => (this.productReviews[productId] = rs || []),
          });
        },
        error: () => alert('Failed to edit review'),
      });
  }

  deleteReview(reviewId: number, productId: number) {
    if (!confirm('Delete review?')) return;
    this.reviewService.delete(reviewId).subscribe({
      next: () => {
        this.productReviews[productId] = (
          this.productReviews[productId] || []
        ).filter((r) => r.id !== reviewId);
      },
      error: () => alert('Failed to delete review'),
    });
  }

  deleteProduct(id: number) {
    if (!confirm('Delete product?')) return;
    this.productService.delete(id).subscribe({
      next: () => this.load(),
      error: () => alert('Failed to delete'),
    });
  }
}
