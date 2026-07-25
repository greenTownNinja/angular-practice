# Angular Practice 🧪

A hands-on, progressive tour of modern Angular — **33 self-contained demos** spanning
fundamentals to advanced change detection, each one a small working example you can click
through, read, and tweak.

Built with **Angular 18.2**, standalone components, the new control flow (`@if`/`@for`/`@switch`),
and signals throughout.

## What's inside

The app is a documentation-style shell: a left sidebar lists chapters; expanding a chapter
reveals its modules; clicking a module lazy-loads its demo into the right-hand panel. Navigation
is data-driven from [`src/app/nav.config.ts`](src/app/nav.config.ts) and routes from
[`src/app/app.routes.ts`](src/app/app.routes.ts).

| Level | Topics |
|-------|--------|
| **1 — Fundamentals** | Components, interpolation & binding, events, two-way binding, control flow, pipes |
| **2 — Communication** | `@Input`/`@Output`, signal I/O (`input()`/`output()`/`model()`), `@ViewChild`, content projection |
| **3 — Routing** | Basic routes, route & query params, nested + lazy loading, guards & resolvers |
| **4 — Services & DI** | `inject()` & shared state, DI deep dive (tokens, `useClass`/`useValue`/`useFactory`, hierarchical injectors), `HttpClient`, interceptors |
| **5 — Reactivity** | Signals core, RxJS basics, `async` pipe & interop (`toSignal`/`toObservable`), HTTP typeahead |
| **6 — Forms** | Template-driven, reactive, dynamic forms & `FormArray`, custom sync/async validators |
| **7 — Lifecycle & Change Detection** | Lifecycle hooks, CD basics, `OnPush`, `markForCheck`/`detectChanges`/`detach`, zoneless & signals CD |
| **8 — Advanced** | Directives, dynamic components, `@defer`, testing with `TestBed`, performance |

The full module-by-module breakdown lives in [`PRACTICE_PLAN.md`](PRACTICE_PLAN.md).

## Getting started

```bash
npm install
npm start          # dev server at http://localhost:4200
```

Other commands:

```bash
npm run build      # production build (lazy-split per module)
npm test           # unit tests via Karma + Jasmine
```

## Notes

- Every route lazy-loads its demo via `loadComponent`, so each module is its own code-split
  chunk and the initial bundle stays lean.
- A few demos call free public APIs over the network: **Datamuse** (5.4 typeahead),
  **JSONPlaceholder** (4.3 HttpClient / 4.4 interceptors), and **picsum.photos** (8.5
  `NgOptimizedImage`). No API keys required.
- The demo code is deliberately heavy on explanatory comments — it's meant to be read, not just run.

## License

[MIT](LICENSE)
