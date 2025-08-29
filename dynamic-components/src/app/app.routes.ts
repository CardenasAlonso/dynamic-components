import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Button } from './button/button';
import { Card } from './card/card';
import { Inpu } from './input/input';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: Dashboard
  },
  {
    path: 'button',
    component: Button
  },
  {
    path: 'card',
    component: Card
  },
  {
    path: 'input',
    component: Inpu
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
