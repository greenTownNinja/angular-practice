import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Post, PostsService } from '../../services/posts.service';

@Component({
  selector: 'app-http-demo',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './http-demo.component.html',
  styleUrl: './http-demo.component.css',
})
export class HttpDemoComponent {
  private postsService = inject(PostsService);

  posts = signal<Post[]>([]);
  loading = signal(false);
  error = signal('');
  created = signal<Post | null>(null);

  title = '';
  body = '';

  load(): void {
    this.loading.set(true);
    this.error.set('');
    // Observables are lazy: this GET only fires because we subscribe here.
    this.postsService.getPosts().subscribe({
      next: (posts) => {
        this.posts.set(posts);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.message ?? 'Request failed');
        this.loading.set(false);
      },
    });
  }

  create(): void {
    if (!this.title.trim()) return;
    this.postsService.createPost({ title: this.title, body: this.body }).subscribe({
      next: (post) => {
        this.created.set(post);
        this.title = '';
        this.body = '';
      },
      error: (err) => this.error.set(err.message ?? 'Create failed'),
    });
  }
}
