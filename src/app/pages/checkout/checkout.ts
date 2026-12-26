
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { LanguageService } from '../../core/language.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './checkout.html'
})
export class Checkout {
  name = '';
  phone = '';
  email = '';
  governorate = '';
  address = '';
  payment = 'cash';

  governorates = [
    'Cairo', 'Giza', 'Alexandria', 'Qalyubia',
    'Dakahlia', 'Gharbia', 'Sharqia', 'Monufia',
    'Beheira', 'Kafr El Sheikh', 'Damietta',
    'Port Said', 'Ismailia', 'Suez', 'Fayoum',
    'Beni Suef', 'Minya', 'Assiut', 'Sohag',
    'Qena', 'Luxor', 'Aswan', 'Red Sea',
    'New Valley', 'Matrouh', 'North Sinai',
    'South Sinai'
  ];

  submitted = false;
get phoneValid(): boolean {
  return /^01[0125][0-9]{8}$/.test(this.phone);
}
  constructor(
    public cart: CartService,
    public lang: LanguageService,
    private router: Router
  ) {}

  placeOrder(): void {
    this.submitted = true;

if (
  !this.name.trim() ||
  !this.phoneValid ||
  !this.governorate ||
  !this.address.trim() ||
  this.cart.items.length === 0
) {
  return;
}

    alert(
      this.lang.getText(
        'Demo order placed successfully!',
        'تم تسجيل الطلب التجريبي بنجاح!'
      )
    );

    this.cart.clear();
    this.router.navigate(['/']);
  }
}
