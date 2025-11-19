import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { PageNotFound } from './components/page-not-found/page-not-found';
import { CalculatorConverter } from './components/calculator-converter/calculator-converter';
import { TemperatureType } from './share/TemperatureEnum';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Home Page',
  },
  {
    path: 'fahrenheit',
    component: CalculatorConverter,
    data: { mode: TemperatureType.Fahrenheit },
    title: 'To Fahrenheit',
  },
  {
    path: 'celsius',
    component: CalculatorConverter,
    data: { mode: TemperatureType.Celsius },
    title: 'To Celsius',
  },
  { path: '**', component: PageNotFound, title: 'Page Not Found' },
];
