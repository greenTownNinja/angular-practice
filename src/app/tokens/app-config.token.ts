import { InjectionToken } from '@angular/core';

export interface AppConfig {
  apiUrl: string;
  theme: 'light' | 'dark';
}

// InjectionToken for a plain value — nothing to instantiate, so useValue is the fit.
export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG');
