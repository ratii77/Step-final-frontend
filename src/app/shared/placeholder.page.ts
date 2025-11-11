import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-placeholder-page',
  standalone: true,
  template: `
    <section class="container py-20">
      <div class="mx-auto max-w-2xl text-center">
        <h1 class="text-3xl font-semibold text-slate-800">{{ title }}</h1>
        <p class="mt-2 text-slate-500">{{ message }}</p>
        <p class="mt-6 text-sm text-slate-400">
          This is a placeholder. Ask to generate this page next.
        </p>
      </div>
    </section>
  `,
})
export class PlaceholderPage {
  private route = inject(ActivatedRoute);
  title = this.route.snapshot.data['title'] ?? 'Coming soon';
  message = this.route.snapshot.data['message'] ?? '';
}
