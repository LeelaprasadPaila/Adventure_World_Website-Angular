import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
  standalone: false
})
export class FooterComponent {
  newsletterEmail = '';
  subscribed = false;
  errorMessage = '';
  currentYear = new Date().getFullYear();

  onSubscribe(): void {
    const email = this.newsletterEmail.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      this.errorMessage = 'Please enter a valid email address.';
      this.subscribed = false;
      return;
    }

    this.errorMessage = '';
    this.subscribed = true;
    this.newsletterEmail = '';
  }
}
