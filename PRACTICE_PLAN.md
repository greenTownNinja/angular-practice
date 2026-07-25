# Angular Practice Plan

A progressive, hands-on plan from fundamentals to advanced Angular topics.
We implement **one module at a time**. Each module has: concept → what we build → done-criteria.

**Stack:** Angular 18.2 · Standalone components · New control flow (`@if`/`@for`/`@switch`) · Signals

**App shell:** A left sidebar lists chapters (levels); clicking a chapter expands its modules, and clicking a module routes its demo into the right-hand content panel. Nav is data-driven from `src/app/nav.config.ts`, routes from `src/app/app.routes.ts`.

Legend: ⬜ not started · 🔄 in progress · ✅ done

---

## Level 1 — Fundamentals

- ✅ **1.1 Components & Templates** — Generate a `hello` component, embed it, understand the 4 files (ts/html/css/spec).
- ✅ **1.2 Interpolation & Property Binding** — `{{ }}`, `[src]`, `[disabled]`. Build a profile card.
- ✅ **1.3 Event Binding** — `(click)`, `(input)`. Build a counter.
- ✅ **1.4 Two-way Binding** — `FormsModule` + `[(ngModel)]`. Live text mirror.
- ✅ **1.5 Control Flow** — `@if`, `@for` (with `track`), `@switch`, `@empty`. Render a list.
- ✅ **1.6 Pipes** — Built-in (`date`, `currency`, `uppercase`, `async`) + a custom pipe.

## Level 2 — Component Communication

- ✅ **2.1 `@Input` / `@Output`** — Parent↔child via properties and `EventEmitter`.
- ✅ **2.2 Signal Inputs/Outputs** — `input()`, `output()`, `model()` (modern API).
- ✅ **2.3 Template Reference Vars & `@ViewChild`** — Access child/DOM from parent.
- ✅ **2.4 Content Projection** — `<ng-content>`, single & multi-slot.

## Level 3 — Routing

- ✅ **3.1 Basic Routes** — Multiple pages + `routerLink` + `<router-outlet>`.
- ✅ **3.2 Route Params & Query Params** — `/user/:id`, read via `ActivatedRoute`.
- ✅ **3.3 Child/Nested Routes & Lazy Loading** — `loadComponent`/`loadChildren`.
- ✅ **3.4 Guards & Resolvers** — `CanActivate`, functional guards, data resolver.

## Level 4 — Services & Dependency Injection

- ✅ **4.1 Services & `inject()`** — Shared state service, `providedIn: 'root'`.
- ✅ **4.2 DI Deep Dive** — Injection tokens, `useClass`/`useValue`/`useFactory`, hierarchical injectors.
- ✅ **4.3 HttpClient** — `provideHttpClient`, GET/POST, typed responses.
- ✅ **4.4 Interceptors** — Functional interceptor (auth header, logging, error handling).

## Level 5 — Reactivity

- ✅ **5.1 Signals Core** — `signal()`, `computed()`, `effect()`, `update`/`set`.
- ✅ **5.2 RxJS Basics** — `Observable`, `Subject`, `BehaviorSubject`, common operators (`map`, `filter`, `switchMap`, `debounceTime`).
- ✅ **5.3 `async` pipe & interop** — `toSignal()` / `toObservable()`.
- ✅ **5.4 Typeahead Search** — Combine `HttpClient` + RxJS operators (the classic exercise).

## Level 6 — Forms

- ✅ **6.1 Template-driven Forms** — Validation, `ngModel`, form state.
- ✅ **6.2 Reactive Forms** — `FormGroup`, `FormControl`, `FormBuilder`, validators.
- ✅ **6.3 Dynamic Forms & `FormArray`** — Add/remove controls at runtime.
- ✅ **6.4 Custom Validators** — Sync & async validators.

## Level 7 — Lifecycle & Change Detection (advanced)

- ✅ **7.1 Lifecycle Hooks** — `ngOnInit`, `ngOnChanges`, `ngDoCheck`, `ngAfterViewInit`, `ngAfterContentInit`, `ngOnDestroy`. Log the order.
- ✅ **7.2 Change Detection Basics** — Default strategy, how/when Angular checks.
- ✅ **7.3 `OnPush` Strategy** — When it re-renders, reference vs mutation pitfalls.
- ✅ **7.4 `markForCheck` / `detectChanges` / `detach`** — `ChangeDetectorRef` API, force updates in OnPush.
- ✅ **7.5 Zoneless & Signals CD** — How signals drive CD without Zone.js.

## Level 8 — Advanced Topics

- ✅ **8.1 Directives** — Custom attribute & structural directives (`HostBinding`, `HostListener`).
- ✅ **8.2 Dynamic Components** — `ViewContainerRef.createComponent`.
- ✅ **8.3 `@defer` blocks** — Lazy rendering with triggers & placeholders.
- ✅ **8.4 Testing** — Unit test a component & service with `TestBed`.
- ✅ **8.5 Performance** — `trackBy`/`track`, pure pipes, `NgOptimizedImage`, memoization.

---

## How we work
1. Pick the next ⬜ module.
2. I explain the concept briefly, then implement a small working example in the app.
3. You run it, experiment, ask questions.
4. Mark ✅ and move on.

**Status:** All 8 levels complete. 🎉
