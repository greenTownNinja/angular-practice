import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { HttpLogService } from '../../services/http-log.service';
import { PostsService } from '../../services/posts.service';

@Component({
  selector: 'app-interceptors-demo',
  standalone: true,
  templateUrl: './interceptors-demo.component.html',
  styleUrl: './interceptors-demo.component.css',
})
export class InterceptorsDemoComponent {
  private postsService = inject(PostsService);
  private http = inject(HttpClient);
  auth = inject(AuthService);
  logService = inject(HttpLogService);

  entries = this.logService.entries;

  goodRequest(): void {
    // Passes through all three interceptors, then succeeds.
    this.postsService.getPosts(2).subscribe({ error: () => {} });
  }

  badRequest(): void {
    // 404 — the errorInterceptor logs it, then re-throws so this handler still runs.
    this.http.get('https://jsonplaceholder.typicode.com/does-not-exist').subscribe({
      error: () => {},
    });
  }

  toggleAuth(): void {
    this.auth.loggedIn() ? this.auth.logout() : this.auth.login();
  }

  clear(): void {
    this.logService.clear();
  }
}
