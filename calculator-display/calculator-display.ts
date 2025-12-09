import { Component,  Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-calculator-display',
  imports: [],
  templateUrl: './calculator-display.html',
  styleUrl: './calculator-display.css',
})
export class CalculatorDisplay implements OnChanges {

  //from parent to child (input)
@Input() nb1!: number;
@Input() nb2!: number;
@Input() op!: string;


// from child to parent (output)
@Output() resultEvent = new EventEmitter<number>();

ngOnChanges(changes: SimpleChanges) {
  let result = 0;
// I use "switch" because there are many cases to handle.
  switch (this.op) {

      case '+': result = this.nb1 + this.nb2; break;

      case '-': result = this.nb1 - this.nb2; break;

      case '*': result = this.nb1 * this.nb2; break;
      
      case '/': result = this.nb2 !== 0 ? this.nb1 / this.nb2 : 0; break;


}


this.resultEvent.emit(result); // to emit the result
}


}

