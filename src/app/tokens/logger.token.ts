import { InjectionToken } from '@angular/core';

export type LogFn = (message: string) => string;

// InjectionToken whose value is built from another injected value (APP_CONFIG) —
// the useFactory case, wired up with `deps` in app.config.ts.
export const LOGGER = new InjectionToken<LogFn>('LOGGER');
