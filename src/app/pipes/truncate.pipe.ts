import { Pipe, PipeTransform } from '@angular/core';

/**
 * CUSTOM PIPE — truncate
 *
 * A pipe is a class decorated with @Pipe that implements PipeTransform.
 * It takes a value, optionally some arguments, and returns a transformed value.
 *
 * Usage in template:
 *   {{ text | truncate }}           → truncates at default 50 chars
 *   {{ text | truncate:20 }}        → truncates at 20 chars
 *   {{ text | truncate:20:'…' }}    → truncates at 20 with custom suffix
 *
 * The pipe name ('truncate') is what you use after the | in the template.
 * Arguments after the first are passed as extra parameters to transform().
 */
@Pipe({
  name: 'truncate',
  standalone: true,
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit = 50, suffix = '...'): string {
    if (!value) return '';
    return value.length <= limit ? value : value.slice(0, limit) + suffix;
  }
}
