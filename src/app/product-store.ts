import { computed, Injectable, signal } from '@angular/core';
import { Product } from './product';

@Injectable({ providedIn: 'root' })
export class ProductStore {
  products = signal<Product[]>([{ id: 1 }, { id: 2 }, { id: 3 }]);
  prices = signal<number[]>([100, 200, 300]);

  productsWithPrices = computed(() => {
    return this.products().map((product, index) => ({
      ...product,
      price: this.prices()[index],
    }));
  });
}
