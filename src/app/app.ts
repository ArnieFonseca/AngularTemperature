import { Component, signal, VERSION  } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navigation } from './navigation/navigation'; 
import { CalculatorConverter  } from './calculator-converter/calculator-converter'; 
import { TemperatureType } from '../share/TemperatureEnum';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navigation,CalculatorConverter,],
  templateUrl: "./app.html",
  styles: [],
})
export class App {
  angularVersion = VERSION.full
  protected readonly title = signal(this.angularVersion)
  protected readonly TemperatureType = TemperatureType;
  
}
