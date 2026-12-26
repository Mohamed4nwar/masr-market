
import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { PRODUCTS, Product } from '../../core/products';
import { CartService } from '../../core/cart.service';
import { LanguageService } from '../../core/language.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    DecimalPipe,
    RouterLink
  ],
  templateUrl: './products.html',
})
export class Products implements OnInit {
  allProducts = PRODUCTS;
  filteredProducts: Product[] = PRODUCTS;
  searchTerm = '';
  selectedCategory = 'All';

  constructor(
    private route: ActivatedRoute,
    public cart: CartService,
    public lang: LanguageService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.selectedCategory = params['category'] || 'All';
      this.filterProducts();
    });
  }

  filterProducts(): void {
    this.filteredProducts = this.allProducts.filter(product => {
      const matchesCategory =
        this.selectedCategory === 'All' ||
        product.category === this.selectedCategory;

      const name = this.lang.isArabic
        ? product.nameAr
        : product.name;

      const matchesSearch = name.toLowerCase().includes(
        this.searchTerm.toLowerCase()
      );

      return matchesCategory && matchesSearch;
    });
  }

  setCategory(category: string): void {
    this.selectedCategory = category;
    this.filterProducts();
  }

  addToCart(product: Product): void {
    this.cart.add(product);
  }
}
