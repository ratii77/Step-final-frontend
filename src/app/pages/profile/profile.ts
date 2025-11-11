import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css'],
})
export class Profile {
  private auth = inject(AuthService);
  private router = inject(Router);

  user!: User;

  constructor() {
    this.auth.getUser().subscribe((res) => (this.user = res));
  }

  getUserDisplayName(): string {
    return this.user?.username || '—';
  }

  getUserInitial(): string {
    return this.getUserDisplayName().charAt(0).toUpperCase();
  }

  userRole(): string | null {
    if (!this.user?.role) return null;
    const role = this.user.role;
    return typeof role === 'string'
      ? role.charAt(0).toUpperCase() + role.slice(1)
      : String(role);
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
