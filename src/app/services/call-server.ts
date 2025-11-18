import { Injectable } from '@angular/core';
import { TemperatureType } from '../../share/TemperatureEnum';

@Injectable({
  providedIn: 'root',
})
export class CallServer {
  public convertTemperature(value: number, mode: TemperatureType): number {
    // Conversion logic based on TemperatureType 
    if (mode === TemperatureType.Fahrenheit) {
      return ((value - 32) * 5) / 9;
    } else {
      return (value * 9) / 5 + 32;
    }
  }
}
