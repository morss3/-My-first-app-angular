import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../interface_product';

@Component({
  selector: '[app-tovar]', // Меняем на атрибутную директиву
  imports: [],
  templateUrl: './tovar.html',
  styleUrls: ['./tovar.css'],
  standalone: true
})
export class Tovar {
  @Input() product!: Product;
  @Input() index!: number;
  @Output() amountAdded = new EventEmitter<Product>();
  @Output() amountDeleted = new EventEmitter<Product>();
  @Output() productDeleted = new EventEmitter<Product>();

  addAmount() {
    console.log('clicked add', this.product.name);
    this.amountAdded.emit(this.product); // Отправляем ВЕСЬ объект товара
  }

  deleteAmount() {
    this.amountDeleted.emit(this.product);
  }
  
  deleteProduct() {
    this.productDeleted.emit(this.product);
  }
}