
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css'
})
export class RegistrationComponent {

  firstName = signal('');
  lastName = signal('');
  email = signal('');
  password = signal('');
  confirmPassword = signal('');

  validationErrors = signal<string[]>([]);
  registrationSuccessful = signal(false);

  register(): void {
    const errors: string[] = [];

    if (!this.firstName().trim()) {
      errors.push('First Name is required.');
    }

    if (!this.lastName().trim()) {
      errors.push('Last Name is required.');
    }

    const email = this.email().trim();
    const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;

    if (!email) {
      errors.push('Email Address is required.');
    } else if (!emailPattern.test(email)) {
      errors.push('Please enter a valid email address.');
    }

    if (!this.password()) {
      errors.push('Password is required.');
    } else if (this.password().length < 8) {
      errors.push('Password must contain at least 8 characters.');
    }

    if (!this.confirmPassword()) {
      errors.push('Please confirm your password.');
    } else if (this.password() !== this.confirmPassword()) {
      errors.push('Passwords do not match.');
    }

    this.validationErrors.set(errors);

    if (errors.length > 0) {
      return;
    }

    // Temporary frontend demonstration only.
    // Real registration will be implemented through Spring Boot.
    this.registrationSuccessful.set(true);
  }
}
