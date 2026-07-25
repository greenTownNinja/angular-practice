import { Component, Input, Output, EventEmitter } from '@angular/core';

/**
 * MODULE 2.1 — @Input / @Output  (CHILD component)
 *
 * @Input()
 *   Declares a property that the PARENT sets from its template.
 *   Data flows:  Parent → Child  (one direction, downward)
 *   The parent writes:  <app-task-item [task]="myTask" />
 *   Angular sets task-item.task = myTask before rendering.
 *
 * @Output()
 *   Declares an EventEmitter the child fires to notify the parent.
 *   Data flows:  Child → Parent  (one direction, upward)
 *   The parent listens:  <app-task-item (toggle)="onToggle($event)" />
 *   Child fires:  this.toggle.emit(this.task.id)
 *
 * Together they form the standard parent↔child communication pattern.
 * No shared service, no direct reference — just props and events.
 */

export interface Task {
  id: number;
  title: string;
  done: boolean;
  priority: 'low' | 'medium' | 'high';
}

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [],
  templateUrl: './task-item.component.html',
  styleUrl: './task-item.component.css',
})
export class TaskItemComponent {
  // ── INPUTS (Parent → Child) ───────────────────────────────
  @Input({ required: true }) task!: Task;
  // required: true — Angular throws a compile error if parent forgets to pass it.

  // ── OUTPUTS (Child → Parent) ──────────────────────────────
  // EventEmitter<T> — T is the type of the value emitted to the parent.
  @Output() toggle = new EventEmitter<number>();   // emits task id
  @Output() remove = new EventEmitter<number>();   // emits task id

  onToggle(): void {
    this.toggle.emit(this.task.id);
  }

  onRemove(): void {
    this.remove.emit(this.task.id);
  }
}
