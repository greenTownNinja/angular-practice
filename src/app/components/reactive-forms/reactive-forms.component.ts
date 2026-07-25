import { Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-forms',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-forms.component.html',
  styleUrl: './reactive-forms.component.css',
})
export class ReactiveFormsComponent {
  private fb = new FormBuilder();

  // The whole shape + validators live here in the class, not scattered across template
  // attributes — the template just binds to controls that already exist.
  signupForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    agree: [false, Validators.requiredTrue],
  });

  submitted = signal<typeof this.signupForm.value | null>(null);

  get name() {
    return this.signupForm.controls.name;
  }
  get email() {
    return this.signupForm.controls.email;
  }
  get password() {
    return this.signupForm.controls.password;
  }
  get agree() {
    return this.signupForm.controls.agree;
  }

  onSubmit(): void {
    if (this.signupForm.invalid) return;
    this.submitted.set(this.signupForm.value);
    this.signupForm.reset({ name: '', email: '', password: '', agree: false });
  }
}
