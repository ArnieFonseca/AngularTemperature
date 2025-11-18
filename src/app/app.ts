import { Component, signal, VERSION } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navigation } from './components/navigation/navigation';
import { CalculatorConverter } from './components/calculator-converter/calculator-converter';
import { TemperatureType } from './share/TemperatureEnum';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navigation, CalculatorConverter],
  templateUrl: './app.html',
  styles: [],
})
export class App {
  // Get the full Angular version
  protected readonly angularVersion: string = VERSION.full;

  // Create a signal to hold the title
  protected readonly title = signal(this.angularVersion);

  // Expose the TemperatureType enum to the template
  protected readonly temperatureType = TemperatureType;
}
