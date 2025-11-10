import { Component } from '@angular/core';
import { First } from "../first/first";

@Component({
  selector: 'app-container',
  imports: [First],
  templateUrl: './container.html',
  styleUrl: './container.css',
})
export class Container {

}
