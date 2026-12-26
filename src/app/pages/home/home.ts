
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCTS } from '../../core/products';
import { CartService } from '../../core/cart.service';
import { LanguageService } from '../../core/language.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html'
})
export class Home {
  products = PRODUCTS;
  featured = PRODUCTS.filter(p => p.featured);

  constructor(
    public cart: CartService,
    public lang: LanguageService
  ) {}

  addToCart(id: number): void {
    const product = PRODUCTS.find(p => p.id === id);
    if (product) this.cart.add(product);
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat(
      this.lang.isArabic ? 'ar-EG' : 'en-EG'
    ).format(price) + ' EGP';
  }
}
