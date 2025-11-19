import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { TemperatureType } from './shared/TemperatureEnum';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Home Page',
  },
  {
    path: 'fahrenheit',
    loadComponent: () => import('./components/calculator-converter/calculator-converter').then(m => m.CalculatorConverter),
    data: { mode: TemperatureType.Fahrenheit },
    title: 'To Fahrenheit',
  },
  {
    path: 'celsius',
    loadComponent: () => import('./components/calculator-converter/calculator-converter').then(m => m.CalculatorConverter),
    data: { mode: TemperatureType.Celsius },
    title: 'To Celsius',
  },
  { path: '**', loadComponent:() => import('./components/page-not-found/page-not-found').then(m => m.PageNotFound), 
    title: 'Page Not Found' },
];
