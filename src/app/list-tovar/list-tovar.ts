import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../interface_product';
import { Tovar } from '../tovar/tovar';

@Component({
  standalone: true,
  selector: 'app-list-tovar',
  imports: [Tovar], // Убедитесь что Tovar импортирован
  templateUrl: './list-tovar.html',
  styleUrls: ['./list-tovar.css'],
})
export class ListTovar {
  @Input() products: Product[] = [];
  // Объявление событий
  @Output() amountAdded = new EventEmitter<Product>();
  @Output() amountDeleted = new EventEmitter<Product>();
  @Output() productDeleted = new EventEmitter<Product>();

  // Методы для обработки событий
  //получает событие
  onAmountAdded(product: Product) {
    console.log('ListTovar got add:', product.name);
    // Отправка события 
    this.amountAdded.emit(product);
  }

  onAmountDeleted(product: Product) {
    this.amountDeleted.emit(product);
  }
  
  onProductDeleted(product: Product) {
    this.productDeleted.emit(product);
  }
}