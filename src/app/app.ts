import { Component, signal, inject } from '@angular/core';
import { Product } from './interface_product';
import { ListTovar } from './list-tovar/list-tovar';
import { MyForm } from './my-form/my-form';
import { ProductService } from './services/product';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [ListTovar, MyForm],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  protected readonly title = signal('Alina');
  private productService = inject(ProductService);

  get products() {
    return this.productService.products();
  }

  addAmount(product: Product) {
    this.productService.increaseAmount(product);
  }

  deleteAmount(product: Product) {
    this.productService.decreaseAmount(product);
  }

  deleteProduct(product: Product) {
    this.productService.deleteProduct(product);
  }

  addProduct(productData: { name: string; amount: number; price: number }) {
    this.productService.addProduct(productData);
  }
  // Добавляем метод сброса
resetProducts() {
  this.productService.resetToInitial();
}
}