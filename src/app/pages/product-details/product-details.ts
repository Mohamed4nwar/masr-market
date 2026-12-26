
import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { PRODUCTS, Product } from '../../core/products';
import { CartService } from '../../core/cart.service';
import { LanguageService } from '../../core/language.service';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [
    CommonModule,
    DecimalPipe,
    RouterLink
  ],
  templateUrl: './product-details.html'
})
export class ProductDetails implements OnInit {
  product?: Product;

  constructor(
    private route: ActivatedRoute,
    public cart: CartService,
    public lang: LanguageService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = PRODUCTS.find(p => p.id === id);
  }

  addToCart(): void {
    if (this.product) {
      this.cart.add(this.product);
    }
  }
}
