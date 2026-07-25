import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { NAV_CHAPTERS } from './nav.config';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  private router = inject(Router);
  chapters = NAV_CHAPTERS;

  // Which chapter is expanded in the sidebar (only one at a time).
  expanded = signal<string | null>(this.chapterForUrl(this.router.url));

  constructor() {
    // Keep the containing chapter open as the user navigates (e.g. deep links, redirects).
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => this.expanded.set(this.chapterForUrl(e.urlAfterRedirects)));
  }

  toggle(id: string): void {
    this.expanded.update((current) => (current === id ? null : id));
  }

  private chapterForUrl(url: string): string {
    return this.chapters.find((c) => url.startsWith('/' + c.id))?.id ?? this.chapters[0].id;
  }
}
