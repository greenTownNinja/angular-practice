import { Component } from '@angular/core';
import { DatePipe, CurrencyPipe, DecimalPipe, PercentPipe,
         UpperCasePipe, LowerCasePipe, TitleCasePipe,
         SlicePipe, JsonPipe, KeyValuePipe } from '@angular/common';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { ReversePipe } from '../../pipes/reverse.pipe';

/**
 * MODULE 1.6 — Pipes
 *
 * A pipe transforms a value in the TEMPLATE without changing the source data.
 * Syntax:  {{ value | pipeName }}
 *          {{ value | pipeName:arg1:arg2 }}   ← colon separates arguments
 *          {{ value | pipe1 | pipe2 }}         ← pipes can be chained
 *
 * BUILT-IN PIPES (from @angular/common):
 *   date        → formats Date objects / timestamps
 *   currency    → formats numbers as money
 *   number      → formats numbers with decimal places
 *   percent     → formats decimals as percentages
 *   uppercase / lowercase / titlecase → text case
 *   slice       → extracts part of a string or array
 *   json        → pretty-prints any object (great for debugging)
 *   keyvalue    → iterates over object keys in @for
 *   async       → unwraps Observables/Promises (covered in Module 5)
 *
 * CUSTOM PIPE:
 *   truncate    → our own pipe in src/app/pipes/truncate.pipe.ts
 *
 * Pipes must be imported in the component's imports[] array (standalone).
 */
@Component({
  selector: 'app-pipes-demo',
  standalone: true,
  imports: [
    // Built-in pipes — each is its own standalone class in @angular/common
    DatePipe, CurrencyPipe, DecimalPipe, PercentPipe,
    UpperCasePipe, LowerCasePipe, TitleCasePipe,
    SlicePipe, JsonPipe, KeyValuePipe,
    // Our custom pipe
    TruncatePipe, ReversePipe
  ],
  templateUrl: './pipes-demo.component.html',
  styleUrl: './pipes-demo.component.css',
})
export class PipesDemoComponent {
  // date pipe
  today = new Date();
  birthday = new Date(1995, 5, 15);  // June 15 1995

  // number / currency / percent pipes
  price = 1234567.89;
  discount = 0.175;
  pi = 3.14159265;

  // text pipes
  title = 'angular pipes are powerful tools';
  longText = 'Angular pipes let you transform displayed values in templates without modifying the underlying data. They are pure functions by default, meaning the same input always produces the same output.';

  // json / keyvalue pipes
  user = { name: 'Viswa', role: 'developer', level: 'intermediate' };

  // slice pipe on array
  languages = ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'Angular', 'RxJS'];
}
