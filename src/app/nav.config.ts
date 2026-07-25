// Single source of truth for the sidebar navigation and (by convention) the routes.
export interface NavModule {
  id: string;
  label: string;
  path: string;
}

export interface NavChapter {
  id: string;
  label: string;
  modules: NavModule[];
}

export const NAV_CHAPTERS: NavChapter[] = [
  {
    id: 'level-1',
    label: 'Level 1 — Fundamentals',
    modules: [
      { id: '1.1', label: '1.1 Components & Templates', path: '/level-1/components' },
      { id: '1.2', label: '1.2 Interpolation & Binding', path: '/level-1/interpolation' },
      { id: '1.3', label: '1.3 Event Binding', path: '/level-1/event-binding' },
      { id: '1.4', label: '1.4 Two-way Binding', path: '/level-1/two-way' },
      { id: '1.5', label: '1.5 Control Flow', path: '/level-1/control-flow' },
      { id: '1.6', label: '1.6 Pipes', path: '/level-1/pipes' },
    ],
  },
  {
    id: 'level-2',
    label: 'Level 2 — Communication',
    modules: [
      { id: '2.1', label: '2.1 @Input / @Output', path: '/level-2/input-output' },
      { id: '2.2', label: '2.2 Signal Inputs / Outputs', path: '/level-2/signal-io' },
      { id: '2.3', label: '2.3 Template Refs & @ViewChild', path: '/level-2/view-child' },
      { id: '2.4', label: '2.4 Content Projection', path: '/level-2/content-projection' },
    ],
  },
  {
    id: 'level-3',
    label: 'Level 3 — Routing',
    modules: [
      { id: '3.1', label: '3.1 Basic Routes', path: '/level-3/basic' },
      { id: '3.2', label: '3.2 Route & Query Params', path: '/level-3/params' },
      { id: '3.3', label: '3.3 Nested & Lazy Loading', path: '/level-3/nested' },
      { id: '3.4', label: '3.4 Guards & Resolvers', path: '/level-3/guards' },
    ],
  },
  {
    id: 'level-4',
    label: 'Level 4 — Services & DI',
    modules: [
      { id: '4.1', label: '4.1 Services & inject()', path: '/level-4/services' },
      { id: '4.2', label: '4.2 DI Deep Dive', path: '/level-4/di' },
      { id: '4.3', label: '4.3 HttpClient', path: '/level-4/http' },
      { id: '4.4', label: '4.4 Interceptors', path: '/level-4/interceptors' },
    ],
  },
  {
    id: 'level-5',
    label: 'Level 5 — Reactivity',
    modules: [
      { id: '5.1', label: '5.1 Signals Core', path: '/level-5/signals' },
      { id: '5.2', label: '5.2 RxJS Basics', path: '/level-5/rxjs' },
      { id: '5.3', label: '5.3 async pipe & interop', path: '/level-5/interop' },
      { id: '5.4', label: '5.4 Typeahead Search', path: '/level-5/typeahead' },
    ],
  },
  {
    id: 'level-6',
    label: 'Level 6 — Forms',
    modules: [
      { id: '6.1', label: '6.1 Template-driven Forms', path: '/level-6/template-forms' },
      { id: '6.2', label: '6.2 Reactive Forms', path: '/level-6/reactive-forms' },
      { id: '6.3', label: '6.3 Dynamic Forms & FormArray', path: '/level-6/dynamic-forms' },
      { id: '6.4', label: '6.4 Custom Validators', path: '/level-6/custom-validators' },
    ],
  },
  {
    id: 'level-7',
    label: 'Level 7 — Lifecycle & CD',
    modules: [
      { id: '7.1', label: '7.1 Lifecycle Hooks', path: '/level-7/lifecycle' },
      { id: '7.2', label: '7.2 Change Detection Basics', path: '/level-7/cd-basics' },
      { id: '7.3', label: '7.3 OnPush Strategy', path: '/level-7/onpush' },
      { id: '7.4', label: '7.4 markForCheck/detectChanges/detach', path: '/level-7/manual-cd' },
      { id: '7.5', label: '7.5 Zoneless & Signals CD', path: '/level-7/zoneless' },
    ],
  },
  {
    id: 'level-8',
    label: 'Level 8 — Advanced Topics',
    modules: [
      { id: '8.1', label: '8.1 Directives', path: '/level-8/directives' },
      { id: '8.2', label: '8.2 Dynamic Components', path: '/level-8/dynamic-components' },
      { id: '8.3', label: '8.3 @defer blocks', path: '/level-8/defer' },
      { id: '8.4', label: '8.4 Testing', path: '/level-8/testing' },
      { id: '8.5', label: '8.5 Performance', path: '/level-8/performance' },
    ],
  },
];
