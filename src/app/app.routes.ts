import { Routes } from '@angular/router';
import { userResolver } from './resolvers/user.resolver';
import { authGuard } from './guards/auth.guard';

// Every route lazy-loads its component with `loadComponent`, so each demo ends up in
// its own code-split chunk and the initial bundle stays small. See Module 3.3.
export const routes: Routes = [
  { path: '', redirectTo: 'level-1/components', pathMatch: 'full' },

  // Level 1 — Fundamentals
  {
    path: 'level-1/components',
    loadComponent: () => import('./components/hello/hello.component').then((m) => m.HelloComponent),
  },
  {
    path: 'level-1/interpolation',
    loadComponent: () =>
      import('./components/profile-card/profile-card.component').then((m) => m.ProfileCardComponent),
  },
  {
    path: 'level-1/event-binding',
    loadComponent: () => import('./components/counter/counter.component').then((m) => m.CounterComponent),
  },
  {
    path: 'level-1/two-way',
    loadComponent: () =>
      import('./components/two-way-binding/two-way-binding.component').then((m) => m.TwoWayBindingComponent),
  },
  {
    path: 'level-1/control-flow',
    loadComponent: () =>
      import('./components/control-flow/control-flow.component').then((m) => m.ControlFlowComponent),
  },
  {
    path: 'level-1/pipes',
    loadComponent: () =>
      import('./components/pipes-demo/pipes-demo.component').then((m) => m.PipesDemoComponent),
  },

  // Level 2 — Communication
  {
    path: 'level-2/input-output',
    loadComponent: () =>
      import('./components/input-output/task-list/task-list.component').then((m) => m.TaskListComponent),
  },
  {
    path: 'level-2/signal-io',
    loadComponent: () =>
      import('./components/signal-io/rating-host/rating-host.component').then((m) => m.RatingHostComponent),
  },
  {
    path: 'level-2/view-child',
    loadComponent: () =>
      import('./components/view-child/view-child-demo/view-child-demo.component').then(
        (m) => m.ViewChildDemoComponent,
      ),
  },
  {
    path: 'level-2/content-projection',
    loadComponent: () =>
      import('./components/content-projection/content-projection-demo/content-projection-demo.component').then(
        (m) => m.ContentProjectionDemoComponent,
      ),
  },

  // Level 3 — Routing
  {
    path: 'level-3/basic',
    loadComponent: () => import('./pages/level-3/basic-routes.component').then((m) => m.BasicRoutesComponent),
    children: [
      { path: '', redirectTo: 'intro', pathMatch: 'full' },
      {
        path: 'intro',
        loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
      },
      {
        path: 'page-a',
        loadComponent: () => import('./pages/about/about.component').then((m) => m.AboutComponent),
      },
      {
        path: 'page-b',
        loadComponent: () => import('./pages/contact/contact.component').then((m) => m.ContactComponent),
      },
    ],
  },
  {
    path: 'level-3/params',
    loadComponent: () => import('./pages/users/users.component').then((m) => m.UsersComponent),
  },
  {
    path: 'level-3/params/:id',
    loadComponent: () => import('./pages/user-detail/user-detail.component').then((m) => m.UserDetailComponent),
    resolve: { user: userResolver },
  },
  {
    path: 'level-3/nested',
    loadComponent: () => import('./pages/settings/settings.component').then((m) => m.SettingsComponent),
    children: [
      { path: '', redirectTo: 'profile', pathMatch: 'full' },
      {
        path: 'profile',
        loadComponent: () =>
          import('./pages/settings/settings-profile/settings-profile.component').then(
            (m) => m.SettingsProfileComponent,
          ),
      },
      {
        path: 'account',
        loadComponent: () =>
          import('./pages/settings/settings-account/settings-account.component').then(
            (m) => m.SettingsAccountComponent,
          ),
      },
    ],
  },
  {
    path: 'level-3/guards',
    loadComponent: () => import('./pages/level-3/guards-demo.component').then((m) => m.GuardsDemoComponent),
    children: [
      {
        path: 'admin',
        canActivate: [authGuard],
        loadComponent: () => import('./pages/admin/admin.component').then((m) => m.AdminComponent),
      },
    ],
  },

  // Level 4 — Services & DI
  {
    path: 'level-4/services',
    loadComponent: () =>
      import('./components/services-di/services-demo/services-demo.component').then((m) => m.ServicesDemoComponent),
  },
  {
    path: 'level-4/di',
    loadComponent: () =>
      import('./components/di-deep-dive/di-demo/di-demo.component').then((m) => m.DiDemoComponent),
  },
  {
    path: 'level-4/http',
    loadComponent: () => import('./components/http-demo/http-demo.component').then((m) => m.HttpDemoComponent),
  },
  {
    path: 'level-4/interceptors',
    loadComponent: () =>
      import('./components/interceptors-demo/interceptors-demo.component').then((m) => m.InterceptorsDemoComponent),
  },

  // Level 5 — Reactivity
  {
    path: 'level-5/signals',
    loadComponent: () =>
      import('./components/signals-core/signals-core.component').then((m) => m.SignalsCoreComponent),
  },
  {
    path: 'level-5/rxjs',
    loadComponent: () =>
      import('./components/rxjs-basics/rxjs-basics.component').then((m) => m.RxjsBasicsComponent),
  },
  {
    path: 'level-5/interop',
    loadComponent: () =>
      import('./components/rxjs-interop/rxjs-interop.component').then((m) => m.RxjsInteropComponent),
  },
  {
    path: 'level-5/typeahead',
    loadComponent: () => import('./components/typeahead/typeahead.component').then((m) => m.TypeaheadComponent),
  },

  // Level 6 — Forms
  {
    path: 'level-6/template-forms',
    loadComponent: () =>
      import('./components/template-forms/template-forms.component').then((m) => m.TemplateFormsComponent),
  },
  {
    path: 'level-6/reactive-forms',
    loadComponent: () =>
      import('./components/reactive-forms/reactive-forms.component').then((m) => m.ReactiveFormsComponent),
  },
  {
    path: 'level-6/dynamic-forms',
    loadComponent: () =>
      import('./components/dynamic-forms/dynamic-forms.component').then((m) => m.DynamicFormsComponent),
  },
  {
    path: 'level-6/custom-validators',
    loadComponent: () =>
      import('./components/custom-validators/custom-validators.component').then((m) => m.CustomValidatorsComponent),
  },

  // Level 7 — Lifecycle & Change Detection
  {
    path: 'level-7/lifecycle',
    loadComponent: () =>
      import('./components/lifecycle-hooks/lifecycle-hooks.component').then((m) => m.LifecycleHooksComponent),
  },
  {
    path: 'level-7/cd-basics',
    loadComponent: () => import('./components/cd-basics/cd-basics.component').then((m) => m.CdBasicsComponent),
  },
  {
    path: 'level-7/onpush',
    loadComponent: () =>
      import('./components/onpush-strategy/onpush-strategy.component').then((m) => m.OnpushStrategyComponent),
  },
  {
    path: 'level-7/manual-cd',
    loadComponent: () => import('./components/manual-cd/manual-cd.component').then((m) => m.ManualCdComponent),
  },
  {
    path: 'level-7/zoneless',
    loadComponent: () =>
      import('./components/zoneless-signals/zoneless-signals.component').then((m) => m.ZonelessSignalsComponent),
  },

  // Level 8 — Advanced Topics
  {
    path: 'level-8/directives',
    loadComponent: () =>
      import('./components/directives-demo/directives-demo.component').then((m) => m.DirectivesDemoComponent),
  },
  {
    path: 'level-8/dynamic-components',
    loadComponent: () =>
      import('./components/dynamic-components/dynamic-components.component').then((m) => m.DynamicComponentsComponent),
  },
  {
    path: 'level-8/defer',
    loadComponent: () => import('./components/defer-demo/defer-demo.component').then((m) => m.DeferDemoComponent),
  },
  {
    path: 'level-8/testing',
    loadComponent: () =>
      import('./components/testing-demo/testing-demo.component').then((m) => m.TestingDemoComponent),
  },
  {
    path: 'level-8/performance',
    loadComponent: () =>
      import('./components/performance-demo/performance-demo.component').then((m) => m.PerformanceDemoComponent),
  },

  { path: '**', redirectTo: 'level-1/components' },
];
