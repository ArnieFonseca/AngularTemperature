import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {RouterLink} from '@angular/router';
 

@Component({
  selector: 'app-navigation',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './navigation.html',
})
export class Navigation {
  /**
   * Exit from the Application
   */
  exitApplication() {
 
    window.location.href = 'http://www.google.com/'
  }
}
