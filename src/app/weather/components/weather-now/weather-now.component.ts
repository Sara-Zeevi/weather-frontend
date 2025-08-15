import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService } from '../../services/weather.service';
import { WeatherNow } from '../../models/weather.models';
import { interval, Subscription } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-weather-now',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weather-now.component.html',
  styleUrls: ['./weather-now.component.scss']
})
export class WeatherNowComponent implements OnInit, OnDestroy {
  weatherNow!: WeatherNow;
  private refreshSub!: Subscription;
  environment = environment;

  constructor(private weatherService: WeatherService) {}

  ngOnInit(): void {
    this.loadWeather();

    // update all 5 minutes
    this.refreshSub = interval(300000).subscribe(() => this.loadWeather());
  }

  loadWeather() {
    this.weatherService.getCurrentWeather('Prague').subscribe({
      next: data => this.weatherNow = data,
      error: err => console.error('Weather fetch error:', err)
    });
  }

  ngOnDestroy(): void {
    this.refreshSub.unsubscribe();
  }

  getBackgroundClass(): string {
    if (!this.weatherNow) return 'weather-default';
    const desc = this.weatherNow.description.toLowerCase();
    if (desc.includes('clear')) return 'weather-clear';
    if (desc.includes('cloud')) return 'weather-cloudy';
    if (desc.includes('rain')) return 'weather-rain';
    if (desc.includes('snow')) return 'weather-snow';
    return 'weather-default';
  }
}
