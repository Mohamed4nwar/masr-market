
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { LanguageService } from '../../core/language.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html'
})
export class Header {
  constructor(
    public cart: CartService,
    public lang: LanguageService
  ) {}
}
