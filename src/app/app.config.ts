import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { authInterceptor } from './interceptors/auth.interceptor';
import { loggingInterceptor } from './interceptors/logging.interceptor';
import { errorInterceptor } from './interceptors/error.interceptor';
import { APP_CONFIG, AppConfig } from './tokens/app-config.token';
import { GREETER, PirateGreeter } from './tokens/greeter.token';
import { LOGGER } from './tokens/logger.token';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withComponentInputBinding()),
    // Interceptors run in array order on the way out (request) and reverse order on the way back (response).
    provideHttpClient(
      withInterceptors([authInterceptor, loggingInterceptor, errorInterceptor]),
    ),

    // useValue: hand the token a plain, already-built value.
    { provide: APP_CONFIG, useValue: { apiUrl: 'https://api.example.com', theme: 'dark' } },

    // useClass: swap which implementation satisfies the token — try PirateGreeter vs EnglishGreeter.
    { provide: GREETER, useClass: PirateGreeter },

    // useFactory: build the value from another injected dependency (APP_CONFIG) via `deps`.
    {
      provide: LOGGER,
      useFactory: (config: AppConfig) => (message: string) => `[${config.theme}] ${message}`,
      deps: [APP_CONFIG],
    },
  ],
};
