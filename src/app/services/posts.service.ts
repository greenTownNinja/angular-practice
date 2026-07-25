import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

// The shape of the JSON the API returns — HttpClient is generic, so we get typed results for free.
export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

// What we send to create one (the API assigns id/userId).
export type NewPost = Pick<Post, 'title' | 'body'>;

@Injectable({ providedIn: 'root' })
export class PostsService {
  private http = inject(HttpClient);
  private readonly baseUrl = 'https://jsonplaceholder.typicode.com/posts';

  // GET a typed list. HttpClient returns a cold Observable — nothing happens until you subscribe.
  getPosts(limit = 5): Observable<Post[]> {
    return this.http.get<Post[]>(this.baseUrl, { params: { _limit: limit } });
  }

  // POST a body and get the created resource back, typed as Post.
  createPost(post: NewPost): Observable<Post> {
    return this.http.post<Post>(this.baseUrl, post);
  }
}
