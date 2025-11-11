import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ProductCard } from '../../components/product-card/product-card';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { Category, Product } from '../../models';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, ProductCard, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements OnInit {
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);

  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  activeCategoryId = signal<number | null>(null);

  featured = computed(() => this.products().slice(0, 8));

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.categoryService
      .list()
      .subscribe({ next: (cs) => this.categories.set(cs || []) });
    this.productService
      .list()
      .subscribe({ next: (ps) => this.products.set(ps || []) });
  }

  selectCategory(id: number) {
    this.activeCategoryId.set(id);
    this.productService
      .list(id)
      .subscribe({ next: (ps) => this.products.set(ps || []) });
  }

  clearFilter() {
    this.activeCategoryId.set(null);
    this.productService
      .list()
      .subscribe({ next: (ps) => this.products.set(ps || []) });
  }
}
