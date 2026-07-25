import { Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { passwordStrength } from '../../validators/password-strength.validator';
import { passwordsMatch } from '../../validators/passwords-match.validator';
import { usernameTaken } from '../../validators/username-taken.validator';

@Component({
  selector: 'app-custom-validators',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './custom-validators.component.html',
  styleUrl: './custom-validators.component.css',
})
export class CustomValidatorsComponent {
  private fb = new FormBuilder();

  form = this.fb.group(
    {
      // Sync validators run first (Validators.required, then passwordStrength on password).
      // The async validator only kicks in once the sync ones already pass.
      username: ['', [Validators.required, Validators.minLength(3)], [usernameTaken()]],
      password: ['', [Validators.required, passwordStrength()]],
      confirmPassword: ['', Validators.required],
    },
    // Cross-field validator lives on the group, not any single control.
    { validators: passwordsMatch('password', 'confirmPassword') },
  );

  submitted = signal<unknown>(null);

  get username() {
    return this.form.controls.username;
  }
  get password() {
    return this.form.controls.password;
  }
  get confirmPassword() {
    return this.form.controls.confirmPassword;
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.submitted.set(this.form.value);
  }
}
