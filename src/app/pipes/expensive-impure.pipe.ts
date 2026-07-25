import { Pipe, PipeTransform } from '@angular/core';

// Impure: opts out of the reference-check shortcut. Angular calls transform()
// on *every* change-detection pass this pipe's view is checked in, regardless
// of whether the input actually changed — same string in, same string out,
// recomputed anyway.
@Pipe({
  name: 'expensiveImpure',
  standalone: true,
  pure: false,
})
export class ExpensiveImpurePipe implements PipeTransform {
  static callCount = 0;

  transform(value: string): string {
    ExpensiveImpurePipe.callCount += 1;
    return value.toUpperCase();
  }
}
