import { Component, input, output } from '@angular/core';
import { Product } from './product';

@Component({
  selector: 'app-product-card',
  template: `
    <div>
      <p>#{{ product().id }}</p>
      <p>€ {{ price() }}</p>
      <button (click)="update()">Simulate Inflation</button>
    </div>
  `,
})
export class ProductCard {
  product = input.required<Product>();
  price = input.required<number>();
  priceChange = output<number>();

  update(): void {
    this.priceChange.emit(this.price() + 10);
  }
}
