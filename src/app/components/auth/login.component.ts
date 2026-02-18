import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <div class="login-container">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Login</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form #loginForm="ngForm" (ngSubmit)="onSubmit(loginForm)">
            <mat-form-field appearance="fill" class="full-width">
              <mat-label>Email</mat-label>
              <input matInput type="email" name="email" ngModel required email #email="ngModel">
              <mat-error *ngIf="email.invalid && (email.dirty || email.touched)">
                Please enter a valid email address
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="fill" class="full-width">
              <mat-label>Password</mat-label>
              <input matInput type="password" name="password" ngModel required minlength="6" #password="ngModel">
              <mat-error *ngIf="password.invalid && (password.dirty || password.touched)">
                Password must be at least 6 characters
              </mat-error>
            </mat-form-field>

            <button mat-raised-button color="primary" type="submit" [disabled]="loginForm.invalid">
              Login
            </button>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 80vh;
      perspective: 1000px;
    }
    mat-card {
      width: 400px;
      padding: 30px;
      background: rgba(22, 22, 26, 0.8) !important;
      backdrop-filter: blur(20px);
      box-shadow: 0 20px 50px rgba(0,0,0,0.5) !important;
      border: 1px solid rgba(255,255,255,0.1) !important;
      transform: rotateX(5deg);
      transition: all 0.5s ease;
    }
    mat-card:hover {
      transform: rotateX(0deg) scale(1.02);
      box-shadow: 0 30px 60px rgba(0,0,0,0.6), 0 0 30px rgba(191, 0, 255, 0.2) !important;
    }
    .full-width {
      width: 100%;
      margin-bottom: 20px;
    }
  `]
})
export class LoginComponent {

  constructor(private router: Router) { }

  onSubmit(form: any) {
    if (form.valid) {
      console.log('Login data:', form.value);
      // Simulate login
      this.router.navigate(['/']);
    }
  }
}
