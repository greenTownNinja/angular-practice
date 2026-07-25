import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskItemComponent, Task } from '../task-item/task-item.component';

/**
 * MODULE 2.1 — @Input / @Output  (PARENT component)
 *
 * The parent owns the data (tasks array) and passes each task DOWN
 * to <app-task-item> via [task]="t"  (@Input).
 *
 * When the child fires an event (toggle / remove), the parent listens
 * via (toggle)="onToggle($event)"  (@Output) and updates its own data.
 *
 * Data flow summary:
 *   Parent owns state
 *     ↓  [task]="t"         passes data to child (@Input)
 *   Child renders it
 *     ↑  (toggle)="..."     child notifies parent (@Output)
 *   Parent updates state → Angular re-renders child with new @Input
 */
@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [FormsModule, TaskItemComponent],  // import child component here
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css',
})
export class TaskListComponent {
  tasks: Task[] = [
    { id: 1, title: 'Learn @Input and @Output',   done: true,  priority: 'high' },
    { id: 2, title: 'Build a parent-child demo',  done: false, priority: 'high' },
    { id: 3, title: 'Practice EventEmitter',      done: false, priority: 'medium' },
    { id: 4, title: 'Read Angular docs on DI',    done: false, priority: 'low' },
  ];

  newTitle = '';
  newPriority: Task['priority'] = 'medium';
  lastEvent = '';   // tracks what happened last — for visual feedback

  // Called when child emits (toggle) — $event is the task id
  onToggle(id: number): void {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.done = !task.done;
      this.lastEvent = `Toggled "${task.title}" → ${task.done ? 'done' : 'undone'}`;
    }
  }

  // Called when child emits (remove) — $event is the task id
  onRemove(id: number): void {
    const task = this.tasks.find(t => t.id === id);
    this.lastEvent = `Removed "${task?.title}"`;
    this.tasks = this.tasks.filter(t => t.id !== id);
  }

  addTask(): void {
    const title = this.newTitle.trim();
    if (!title) return;
    this.tasks.push({ id: Date.now(), title, done: false, priority: this.newPriority });
    this.lastEvent = `Added "${title}"`;
    this.newTitle = '';
  }

  get doneCount(): number { return this.tasks.filter(t => t.done).length; }
}
