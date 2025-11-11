import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

import { ProductCard } from '../../components/product-card/product-card';
import { ProductService } from '../../services/product.service';
import { ReviewService } from '../../services/review.service';
import { CartService } from '../../services/cart.service';
import { Product, Review } from '../../models';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, ProductCard, RouterModule, ReactiveFormsModule],
  templateUrl: './product-details.html',
  styleUrls: ['./product-details.css'],
})
export class ProductDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private reviewService = inject(ReviewService);
  private cart = inject(CartService);
  private fb = inject(FormBuilder);

  product: Product | null = null;
  reviews: Review[] = [];
  related: Product[] = [];

  form = this.fb.group({ rate: [5, Validators.required], comment: [''] });
  loading = false;

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const id = Number(params['id']);
      if (!id) return;

      this.productService.getById(id).subscribe({
        next: (p) => {
          this.product = p;
          this.loadRelated();
          this.loadReviews();
        },
        error: () => {},
      });
    });
  }

  loadRelated() {
    if (!this.product) return;
    this.productService.list(this.product.categoryId).subscribe({
      next: (ps) =>
        (this.related = (ps || [])
          .filter((p) => p.id !== this.product?.id)
          .slice(0, 4)),
    });
  }

  loadReviews() {
    if (!this.product) return;
    this.reviewService.getByProduct(this.product.id || 0).subscribe({
      next: (rs) => (this.reviews = rs || []),
      error: () => (this.reviews = []),
    });
  }

  submitReview() {
    if (!this.product || this.form.invalid) return;
    this.loading = true;

    const body = {
      productId: this.product.id || 0,
      rate: this.form.value.rate,
      comment: this.form.value.comment,
    };

    this.reviewService.create(body as any).subscribe({
      next: () => {
        this.loading = false;
        this.form.reset({ rate: 5, comment: '' });
        this.loadReviews();
      },
      error: () => {
        this.loading = false;
        alert('Failed to post review');
      },
    });
  }

  addToCart() {
    if (!this.product?.id) return;
    this.cart.addToCart(this.product.id).subscribe({
      next: () => alert('Added to cart'),
      error: () => alert('Failed to add to cart'),
    });
  }
}
