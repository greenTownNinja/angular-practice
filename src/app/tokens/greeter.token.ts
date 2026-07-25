import { InjectionToken } from '@angular/core';

export interface Greeter {
  greet(name: string): string;
}

// InjectionToken for an interface — Greeter has no runtime representation, so it can't
// be used as a provider token by itself. Swappable via useClass.
export const GREETER = new InjectionToken<Greeter>('GREETER');

export class EnglishGreeter implements Greeter {
  greet(name: string): string {
    return `Hello, ${name}!`;
  }
}

export class PirateGreeter implements Greeter {
  greet(name: string): string {
    return `Arrr, ${name}, welcome aboard!`;
  }
}
