import { Injectable } from '@angular/core';

// providedIn: 'root' gives a single shared instance at the root injector. Components
// that re-provide it in their own `providers` array (see scoped-box.component.ts) get
// a fresh instance instead — that contrast is the whole point of the 4.2 demo.
@Injectable({ providedIn: 'root' })
export class InstanceIdService {
  readonly id = Math.random().toString(36).slice(2, 8);
}
