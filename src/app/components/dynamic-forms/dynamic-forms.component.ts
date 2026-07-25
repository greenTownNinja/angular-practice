import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-dynamic-forms',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './dynamic-forms.component.html',
  styleUrl: './dynamic-forms.component.css',
})
export class DynamicFormsComponent {
  private fb = new FormBuilder();

  // A FormArray holds a variable-length list of controls (here, FormGroups).
  // Angular tracks each row's own validity and rolls it up into the array's validity.
  form = this.fb.group({
    skills: this.fb.array([this.newSkillRow()]),
  });

  submitted = signal<unknown>(null);

  get skills() {
    return this.form.controls.skills;
  }

  private newSkillRow() {
    return this.fb.group({
      name: ['', Validators.required],
      level: ['Beginner', Validators.required],
    });
  }

  addSkill(): void {
    this.skills.push(this.newSkillRow());
  }

  removeSkill(index: number): void {
    // Never remove the last row — always leave one for the user to fill in.
    if (this.skills.length === 1) return;
    this.skills.removeAt(index);
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.submitted.set(this.form.value);
  }
}
