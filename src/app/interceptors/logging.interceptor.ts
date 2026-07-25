import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { tap } from 'rxjs';
import { HttpLogService } from '../services/http-log.service';

// Logs each request and how long it took. tap() lets us peek at the response
// stream without altering it.
export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  const log = inject(HttpLogService);
  const startedAt = Date.now();

  log.add(`log: → ${req.method} ${req.url}`);

  return next(req).pipe(
    tap((event) => {
      if (event instanceof HttpResponse) {
        const ms = Date.now() - startedAt;
        log.add(`log: ← ${event.status} ${req.url} (${ms}ms)`);
      }
    }),
  );
};
