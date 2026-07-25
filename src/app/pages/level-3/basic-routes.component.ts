import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-basic-routes',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <section class="page">
      <h2>3.1 Basic Routes</h2>
      <p>An inner navigation with <code>routerLink</code> + a nested <code>&lt;router-outlet&gt;</code>.</p>
      <nav class="sub-nav">
        <a routerLink="intro" routerLinkActive="active">Intro</a>
        <a routerLink="page-a" routerLinkActive="active">Page A</a>
        <a routerLink="page-b" routerLinkActive="active">Page B</a>
      </nav>
      <router-outlet />
    </section>
  `,
  styles: [
    `
      .sub-nav {
        display: flex;
        gap: 1rem;
        margin: 0.75rem 0;
      }
      .sub-nav a {
        text-decoration: none;
        color: #333;
        padding: 0.25rem 0.5rem;
        border-radius: 4px;
      }
      .sub-nav a.active {
        background: #e0e0e0;
        font-weight: bold;
      }
    `,
  ],
})
export class BasicRoutesComponent {}
