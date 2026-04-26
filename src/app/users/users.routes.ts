import { Routes } from '@angular/router';

export const usersRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'trees',
    loadComponent: () =>
      import('./trees/trees.component').then((m) => m.TreesComponent),
  },
  {
    path: 'community',
    loadComponent: () =>
      import('./community/community.component').then(
        (m) => m.CommunityComponent,
      ),
  },
  {
    path: 'nursery',
    loadComponent: () =>
      import('./nursery/nursery.component').then((m) => m.NurseryComponent),
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/dashboard.component').then(
        (m) => m.DashboardComponent,
      ),
  },
];
