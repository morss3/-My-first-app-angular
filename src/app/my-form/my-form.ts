import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-my-form',
  imports: [FormsModule],
  templateUrl: './my-form.html',
  styleUrl: './my-form.css'
})
export class MyForm {
  //MyForm объявляет событие:
  @Output() productAdded = new EventEmitter<{name: string, amount: number, price: number}>();

  newProductName: string = '';
  newProductAmount: number = 1;
  newProductPrice: number = 0;

  addProduct() {
    if (this.newProductName && this.newProductPrice > 0 && this.newProductAmount>=0) {
      // MyForm отправляет данные
      this.productAdded.emit({
        name: this.newProductName,
        amount: this.newProductAmount,
        price: this.newProductPrice
      });
      this.newProductName = '';
      this.newProductAmount = 1;
      this.newProductPrice = 0;
    }
  }
}