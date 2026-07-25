import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// A cross-field validator is attached to the FormGroup (not a single control), so it
// can compare sibling controls — here, password vs confirmPassword.
export function passwordsMatch(passwordKey: string, confirmKey: string): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const password = group.get(passwordKey)?.value;
    const confirm = group.get(confirmKey)?.value;

    if (!password || !confirm) return null;

    return password === confirm ? null : { passwordsMismatch: true };
  };
}
