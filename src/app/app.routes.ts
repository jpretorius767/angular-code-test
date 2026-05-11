import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/vehicles/pages/vehicles-page.component').then(
        (m) => m.VehiclePageComponent
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
