import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { HttpLogService } from '../services/http-log.service';

// Central place to observe failures. We log then re-throw so the calling code's
// error handler still runs (an interceptor that swallowed the error would hide it).
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const log = inject(HttpLogService);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      log.add(`error: ${err.status} on ${req.method} ${req.url} — ${err.message}`, 'error');
      return throwError(() => err);
    }),
  );
};
