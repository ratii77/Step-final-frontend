import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class Register {
  private auth = inject(AuthService);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  form = this.fb.group({
    username: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  loading = false;
  error: string | null = null;

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = null;

    const { username, email, password } = this.form.value as {
      username: string;
      email: string;
      password: string;
    };

    this.auth.register(username, email, password).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/auth/verify'], { queryParams: { email } });
      },
      error: (err) => {
        this.loading = false;
        this.error =
          err?.error?.message || err?.statusText || 'Registration failed';
      },
    });
  }
}
