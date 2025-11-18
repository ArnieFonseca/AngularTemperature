import { Component, signal, WritableSignal, ViewChild, ElementRef, Input } from '@angular/core';
import { NumericValidator } from '../../../share/numeric-validator';
import { TemperatureType } from '../../../share/TemperatureEnum';
import { CallServer } from '../../services/call-server';

@Component({
  selector: 'app-calculator-converter',
  imports: [],
  templateUrl: './calculator-converter.html',
  styles: ``,
})
export class CalculatorConverter {
  // Injecting the CallServer service
  constructor(private service: CallServer) {}

  // Signal to indicate error state
  isError: WritableSignal<boolean> = signal(false);
  result: WritableSignal<string> = signal('');
  temperatureMode = TemperatureType;

  @Input() mode: TemperatureType = TemperatureType.Celsius;
  @ViewChild('srcTemperature') srcTemperature!: ElementRef;

  // Handler for keypress events on the source temperature input
  onSourceKeyPress(event: KeyboardEvent) {
    return NumericValidator.isValidInput(event);
  }

  // Handler for keydown events on the source temperature input
  onKeyDownEvent(event: KeyboardEvent) {
    // Reset error state and result on any keydown
    this.isError.set(false);
    this.result.set('');

    // If the Enter key is pressed, trigger the conversion
    if (event.key === 'Enter') {
      this.onClickEvent();
    }
  }

  // Handler for the Convert button click event
  onClickEvent() {
    // Access the native HTML element using nativeElement
    const inputElement = this.srcTemperature.nativeElement as HTMLInputElement;
    if (inputElement.value.trim() === '') {
      this.isError.set(true);
      return;
    }

    const inputValue = parseFloat(inputElement.value);

    this.result.set(this.service.convertTemperature(inputValue, this.mode).toFixed(2));
  }
}
