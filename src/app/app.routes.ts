import { Routes } from '@angular/router';

import { PaisesPageComponent } from './features/paises/pages/paises-page/paises-page';
import { PaisesDetailPageComponent } from './features/paises/pages/paises-detail-page/paises-detail-page';
import { PaisCardComponent } from './components/paises-card/paises-card';

export const routes: Routes = [

  {
    path: '',
    component: PaisesPageComponent,
    pathMatch: 'full'
  },

  {
    path: 'paises/:name', 
    component: PaisesDetailPageComponent
  },

    {
    path: 'paises/:card', 
    component: PaisCardComponent
  },

  {
    path: '**',
    redirectTo: '',
  },

];