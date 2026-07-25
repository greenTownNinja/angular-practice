import { Directive, HostBinding, HostListener, Input } from '@angular/core';

// An attribute directive: no template of its own, just attaches behavior to the
// host element it's applied to (any element carrying appHighlight).
@Directive({
  selector: '[appHighlight]',
  standalone: true,
})
export class HighlightDirective {
  @Input() appHighlight = '#d3be05ff'; // the color to use, settable via the same attribute

  // HostBinding writes to a property/attribute/style of the host element.
  @HostBinding('style.backgroundColor') background = 'transparent';
  @HostBinding('style.cursor') cursor = 'default';

  // HostListener wires up a native DOM event on the host element.
  @HostListener('mouseenter')
  onMouseEnter(): void {
    // A bare `appHighlight` attribute (no [appHighlight]="...") still counts as a
    // binding — Angular sets the input to the attribute's literal value, which is
    // "" when none is given, overwriting the field's default above. Fall back here.
    this.background = this.appHighlight || '#fff59d';
    this.cursor = 'pointer';
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.background = 'transparent';
    this.cursor = 'default';
  }
}
