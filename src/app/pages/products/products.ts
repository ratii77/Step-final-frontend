import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductCard } from '../../components/product-card/product-card';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { Category, Product } from '../../models';

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCard],
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
})
export class Products implements OnInit {
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);

  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  activeCategoryId = signal<number | null>(null);

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories() {
    this.categoryService
      .list()
      .subscribe({ next: (cs) => this.categories.set(cs || []) });
  }

  loadProducts(categoryId: number | null = null) {
    this.productService
      .list(categoryId || undefined)
      .subscribe({ next: (ps) => this.products.set(ps || []) });
  }

  selectCategory(id: number | null) {
    this.activeCategoryId.set(id);
    this.loadProducts(id);
  }
}
