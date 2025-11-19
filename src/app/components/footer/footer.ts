import { Component, VERSION} from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styles: ``,
})
export class Footer {
  protected readonly angularVersion: string = VERSION.full;
}
