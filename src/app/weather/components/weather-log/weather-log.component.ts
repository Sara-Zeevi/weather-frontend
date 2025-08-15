import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { WeatherService } from '../../services/weather.service';
import { WeatherLogEntry } from '../../models/weather.models';

@Component({
  selector: 'app-weather-log',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weather-log.component.html',
  styleUrls: ['./weather-log.component.scss']
})

// נועדה למימוש עתידי
export class WeatherLogComponent implements OnInit {
  weatherLog$!: Observable<WeatherLogEntry[]>;

  constructor(private weatherService: WeatherService) {}

  ngOnInit(): void {
    //this.weatherLog$ = this.weatherService.getWeatherLog();
  }
}
