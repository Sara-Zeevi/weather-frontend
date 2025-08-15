import { Component } from '@angular/core';
import { WeatherNowComponent } from './weather/components/weather-now/weather-now.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [WeatherNowComponent, RouterOutlet],
  template: `<app-weather-now></app-weather-now>`,
})
export class AppComponent {}
