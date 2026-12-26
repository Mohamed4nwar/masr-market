
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LanguageService } from '../../core/language.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './auth.html'
})
export class Auth {
  email = '';
  password = '';
  isRegister = false;

  constructor(
    public lang: LanguageService,
    private router: Router
  ) {}

  submit(): void {
    if (!this.email.trim() || !this.password.trim()) {
      alert(this.lang.getText(
        'Please enter your email and password.',
        'يرجى إدخال البريد الإلكتروني وكلمة المرور.'
      ));
      return;
    }

    alert(this.lang.getText(
      'Demo only: authentication is not connected to a server.',
      'هذه نسخة تجريبية: تسجيل الدخول غير متصل بخادم.'
    ));
  }
}
