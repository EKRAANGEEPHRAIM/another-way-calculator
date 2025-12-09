import { Component,  } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CalculatorDisplay } from '../calculator-display/calculator-display';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [CalculatorDisplay, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
   a = 0 ;
   b = 0 ; 
   operation = '+';
   result = 0;

}
