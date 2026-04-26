import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./landing/landing/landing.component').then(
        (m) => m.LandingComponent,
      ),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./auth/register/register.component').then(
        (m) => m.RegisterComponent,
      ),
  },
  {
    path: 'users',
    loadChildren: () =>
      import('./users/users.routes').then((m) => m.usersRoutes),
  },
  { path: 'home', redirectTo: '/users/home', pathMatch: 'full' },
  { path: 'trees', redirectTo: '/users/trees', pathMatch: 'full' },
  { path: 'community', redirectTo: '/users/community', pathMatch: 'full' },
  { path: 'nursery', redirectTo: '/users/nursery', pathMatch: 'full' },
  { path: 'dashboard', redirectTo: '/users/dashboard', pathMatch: 'full' },
  {
    path: 'admin',
    loadComponent: () =>
      import('./admin/dashboard/dashboard.component').then(
        (m) => m.DashboardComponent,
      ),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./admin/overview/overview.component').then(
            (m) => m.OverviewComponent,
          ),
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./admin/users/users.component').then((m) => m.UsersComponent),
      },
      {
        path: 'trees',
        loadComponent: () =>
          import('./admin/trees/trees.component').then((m) => m.TreesComponent),
      },
      {
        path: 'pledges',
        loadComponent: () =>
          import('./admin/pledges/pledges.component').then(
            (m) => m.PledgesComponent,
          ),
      },
      {
        path: 'nurseries',
        loadComponent: () =>
          import('./admin/nurseries/nurseries.component').then(
            (m) => m.NurseriesComponent,
          ),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
