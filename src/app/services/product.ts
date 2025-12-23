import { Injectable, signal } from '@angular/core';
import { Product } from '../interface_product';
import { ListProd } from '../products'; // Импортируем начальные данные

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  // Используем signal и передаем начальные данные из ListProd
  private productsSignal = signal<Product[]>([...ListProd]);

  // Геттер для получения products
  get products() {
    return this.productsSignal.asReadonly();
  }

  // Метод для добавления товара
  addProduct(productData: { name: string; amount: number; price: number }) {
    const newProduct: Product = {
      name: productData.name,
      amount: productData.amount,
      price: productData.price,
      sum: productData.amount * productData.price
    };
    
    this.productsSignal.update(products => [...products, newProduct]);
  }

  // Метод для увеличения количества
  increaseAmount(product: Product) {
    this.productsSignal.update(products =>
      products.map(p =>
        p === product
          ? { ...p, amount: p.amount + 1, sum: (p.amount + 1) * p.price }
          : p
      )
    );
  }

  // Метод для уменьшения количества
  decreaseAmount(product: Product) {
    if (product.amount > 0) {
      this.productsSignal.update(products =>
        products.map(p =>
          p === product
            ? { ...p, amount: p.amount - 1, sum: (p.amount - 1) * p.price }
            : p
        )
      );
    }
  }

  // Метод для удаления товара
  deleteProduct(product: Product) {
    this.productsSignal.update(products =>
      products.filter(p => p !== product)
    );
  }

  // Дополнительный метод: сброс к начальным данным
  resetToInitial() {
    this.productsSignal.set([...ListProd]);
  }
}