export interface WeatherNow {
  city: string;
  tempC: number;
  humidityPercent: number;
  windKph: number;
  description: string;
  observedAtUtc: string;
}


export interface WeatherLogEntry {
  city: string;
  tempC: number;
  observedAtUtc: string;
}
