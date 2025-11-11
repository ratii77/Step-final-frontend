import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { User } from '../../models';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private auth = inject(AuthService);
  private router = inject(Router);

  isAuthed = signal(this.auth.isAuthenticated);
  isAdmin = signal(false);
  cartCount = signal(0);
  user?: User;

  ngOnInit(): void {
    this.auth.getUser().subscribe((res) => {
      this.user = res;
    });

    const admin =
      this.user?.role &&
      (this.user.role === 'Admin' ||
        this.user.role === 'admin' ||
        this.user.role.toLowerCase() === 'admin');

    this.isAdmin.set(!!admin);
  }

  onAuth() {
    if (this.isAuthed()) {
      this.auth.logout();
      this.isAuthed.set(false);
      this.isAdmin.set(false);
      this.router.navigate(['/']);
    } else {
      this.router.navigate(['/auth/login']);
    }
  }

  onMenuToggle() {}
}
