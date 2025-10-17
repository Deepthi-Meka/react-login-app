import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  formData = {
    email: '',
    password: ''
  };
  
  errors: any = {};
  isSubmitting = false;
  isLoggedIn = false;

  validateForm(): boolean {
    this.errors = {};
    
    // Email validation
    if (!this.formData.email) {
      this.errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(this.formData.email)) {
      this.errors.email = 'Email address is invalid';
    }
    
    // Password validation
    if (!this.formData.password) {
      this.errors.password = 'Password is required';
    } else if (this.formData.password.length < 6) {
      this.errors.password = 'Password must be at least 6 characters';
    }

    return Object.keys(this.errors).length === 0;
  }

  async onSubmit(form: NgForm) {
    if (form.valid) {
      this.isSubmitting = true;
      
      if (this.validateForm()) {
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // Accept any valid email/password combination
          if (this.formData.email && this.formData.password.length >= 6) {
            console.log('Login successful!');
            this.isLoggedIn = true;
          } else {
            this.errors.submit = 'Invalid email or password';
          }
        } catch (error) {
          console.error('Submission error:', error);
          this.errors.submit = 'Failed to submit form. Please try again.';
        }
      }
      
      this.isSubmitting = false;
    }
  }

  logout() {
    this.isLoggedIn = false;
    this.formData = {
      email: '',
      password: ''
    };
  }
}