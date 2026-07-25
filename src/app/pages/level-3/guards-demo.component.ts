import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-guards-demo',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <section class="page">
      <h2>3.4 Guards & Resolvers</h2>
      <p>
        The Admin page below is protected by a functional <code>CanActivateFn</code>. While logged out,
        navigating there redirects you back here.
      </p>
      <p>
        Status: <strong>{{ auth.loggedIn() ? 'logged in' : 'logged out' }}</strong>
        <button type="button" (click)="auth.loggedIn() ? auth.logout() : auth.login()">
          {{ auth.loggedIn() ? 'Log out' : 'Log in' }}
        </button>
      </p>
      <nav class="sub-nav">
        <a routerLink="admin" routerLinkActive="active">Go to Admin (guarded)</a>
      </nav>
      <router-outlet />
      <p class="hint">
        (The resolver half of this module lives on <code>3.2 Route &amp; Query Params</code>, where
        <code>userResolver</code> pre-fetches the user before the detail route activates.)
      </p>
    </section>
  `,
  styles: [
    `
      .sub-nav {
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
      .hint {
        color: #666;
        font-size: 0.9rem;
      }
      button {
        margin-left: 0.5rem;
      }
    `,
  ],
})
export class GuardsDemoComponent {
  auth = inject(AuthService);
}
