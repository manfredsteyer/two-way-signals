import { Component, inject } from '@angular/core';
import { ProductStore } from './product-store';
import { ProductCard } from './product-card';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-product-page',
  imports: [ProductCard, JsonPipe],
  template: `
    <h1>Products</h1>

    @for (product of products(); track product.id) {
    <app-product-card
      [product]="product"
      [(price)]="prices()[product.id - 1]"
    />
    <!-- This would not work with a two-way binding -->
    }

    <pre>{{ productsWithPrices() | json }}</pre>
  `,
})
export class ProductPage {
  productStore = inject(ProductStore);

  products = this.productStore.products;
  productsWithPrices = this.productStore.productsWithPrices;
  prices = this.productStore.prices;

  updatePrice(productId: number, newPrice: number): void {
    this.prices.update((prices) =>
      prices.map((price, index) => {
        if (index === productId) {
          return newPrice;
        }
        return price;
      })
    );
  }
}
