import { Component  } from '@angular/core';
import { Navigation } from './components/navigation/navigation';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Navigation, Footer],
  templateUrl: './app.html',
  styles: [],
})
export class App {

}
