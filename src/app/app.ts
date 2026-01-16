import { Component, inject } from '@angular/core';
import { ProductPage } from './product-page';
import { ProductStore } from './product-store';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [ProductPage, JsonPipe],
  template: `
    <div class="container">
      <app-product-page />
      <app-product-page />
      <pre>{{ productsWithPrices() | json }}</pre>
    </div>
  `,
})
export class App {
  productStore = inject(ProductStore);
  productsWithPrices = this.productStore.productsWithPrices;
}
