
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/language.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html'
})
export class Footer {
  constructor(public lang: LanguageService) {}

  year = new Date().getFullYear();
}
