import { WeatherNowComponent } from './weather/components/weather-now/weather-now.component';

export const routes = [
  { path: '', loadComponent: () => import('./weather/components/weather-now/weather-now.component').then(c => c.WeatherNowComponent) }
];
