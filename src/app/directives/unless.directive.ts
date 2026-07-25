import { Directive, Input, TemplateRef, ViewContainerRef, inject } from '@angular/core';

// A structural directive: it controls whether (and how) a <ng-template> is
// stamped into the DOM. `*appUnless="cond"` renders its host element exactly
// when `cond` is falsy — the mirror image of the built-in `*ngIf`.
@Directive({
  selector: '[appUnless]',
  standalone: true,
})
export class UnlessDirective {
  private templateRef = inject(TemplateRef<unknown>);
  private viewContainer = inject(ViewContainerRef);
  private hasView = false;

  @Input() set appUnless(condition: boolean) {
    if (!condition && !this.hasView) {
      // createEmbeddedView instantiates the <ng-template> content into this spot in the DOM.
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.hasView = true;
    } else if (condition && this.hasView) {
      this.viewContainer.clear();
      this.hasView = false;
    }
  }
}
