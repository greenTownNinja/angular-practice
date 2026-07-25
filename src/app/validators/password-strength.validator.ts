import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// A sync validator is just a function: control in, ValidationErrors (or null if valid) out.
// No async work here, so it runs synchronously on every value change.
export function passwordStrength(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value: string = control.value ?? '';
    if (!value) return null; // let `required` handle emptiness

    const hasNumber = /\d/.test(value);
    const hasUpper = /[A-Z]/.test(value);

    if (hasNumber && hasUpper) return null;

    return { passwordStrength: { hasNumber, hasUpper } };
  };
}
