// weather.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WeatherNow } from '../models/weather.models';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private apiUrl = '/api/weather/now';

  constructor(private http: HttpClient) {}

  getCurrentWeather(city: string): Observable<WeatherNow> {
    return this.http.get<WeatherNow>(`${this.apiUrl}?city=${city}`);
  }
}
