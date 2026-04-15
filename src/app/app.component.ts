import { Component } from '@angular/core';
import { stdArr } from './shared/consts/student';
import { Istd } from './shared/models/student';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'basic1';
       stdArr:Array<Istd>=stdArr

}
