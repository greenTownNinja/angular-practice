import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

export interface SignupModel {
  name: string;
  email: string;
  password: string;
  agree: boolean;
}

@Component({
  selector: 'app-template-forms',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './template-forms.component.html',
  styleUrl: './template-forms.component.css',
})
export class TemplateFormsComponent {
  model: SignupModel = { name: '', email: '', password: '', agree: false };
  submitted = signal<SignupModel | null>(null);

  // The whole form's validity comes from NgForm, built automatically from every
  // ngModel-bound control's own validation state — nothing to wire manually.
  onSubmit(form: NgForm): void {
    if (form.invalid) return;
    this.submitted.set({ ...this.model });
    form.resetForm();
  }
}
