import { Pipe, PipeTransform } from '@angular/core';

// Pure (the default): Angular only calls transform() again when the *reference*
// of `value` (or any argument) changes — not on every change-detection pass.
@Pipe({
  name: 'expensivePure',
  standalone: true,
  pure: true,
})
export class ExpensivePurePipe implements PipeTransform {
  static callCount = 0;

  transform(value: string): string {
    ExpensivePurePipe.callCount += 1;
    return value.toUpperCase();
  }
}
