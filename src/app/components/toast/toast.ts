import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ToastService } from '../../services/toast.service';

@Component({
  standalone: true,
  selector: 'app-toast',
  imports: [CommonModule],
  styleUrl: './toast.css',
  templateUrl: './toast.html',
})
export class Toast {
  private toastService = inject(ToastService);
  toasts$ = this.toastService.toasts;

  getToastClasses(type: string): string {
    const baseClasses = 'bg-white border';
    switch (type) {
      case 'error':
        return `${baseClasses} border-red-200 bg-red-50 text-red-800`;
      case 'success':
        return `${baseClasses} border-green-200 bg-green-50 text-green-800`;
      case 'warning':
        return `${baseClasses} border-yellow-200 bg-yellow-50 text-yellow-800`;
      case 'info':
        return `${baseClasses} border-blue-200 bg-blue-50 text-blue-800`;
      default:
        return `${baseClasses} border-slate-200 bg-slate-50 text-slate-800`;
    }
  }

  removeToast(id: string): void {
    this.toastService.remove(id);
  }
}
