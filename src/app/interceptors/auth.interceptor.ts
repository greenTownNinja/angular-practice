import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { HttpLogService } from '../services/http-log.service';

// Requests are immutable — you can't mutate them, you clone with the changes you want.
// Here we attach an Authorization header when the user is "logged in".
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const log = inject(HttpLogService);

  if (auth.loggedIn()) {
    const cloned = req.clone({ setHeaders: { Authorization: 'Bearer demo-token-123' } });
    log.add(`auth: attached Authorization header to ${req.method} ${req.url}`);
    return next(cloned);
  }

  log.add(`auth: no token (logged out) — sent ${req.method} ${req.url} unauthenticated`);
  return next(req);
};
