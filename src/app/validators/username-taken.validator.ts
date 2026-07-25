import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { Observable, map, of } from 'rxjs';
import { delay } from 'rxjs/operators';

const RESERVED_USERNAMES = ['admin', 'root', 'viswa', 'test'];

// An async validator returns an Observable/Promise instead of a plain value. Angular
// marks the control PENDING while it's in flight, and reactive forms wait for it
// before the control (and the form) can become fully VALID.
export function usernameTaken(): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    const value: string = (control.value ?? '').trim().toLowerCase();
    if (!value) return of(null);

    // Simulated network round-trip.
    return of(RESERVED_USERNAMES.includes(value)).pipe(
      delay(600),
      map((taken) => (taken ? { usernameTaken: true } : null)),
    );
  };
}
