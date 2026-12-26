
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  language: 'en' | 'ar' = 'en';

  toggle(): void {
    this.language = this.language === 'en' ? 'ar' : 'en';

    document.documentElement.lang = this.language;
    document.documentElement.dir =
      this.language === 'ar' ? 'rtl' : 'ltr';
  }

  get isArabic(): boolean {
    return this.language === 'ar';
  }

  getText(en: string, ar: string): string {
    return this.isArabic ? ar : en;
  }
}
