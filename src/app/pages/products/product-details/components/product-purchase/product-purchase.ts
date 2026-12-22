import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-product-purchase',
  styleUrl: './product-purchase.css',
  templateUrl: './product-purchase.html',
})
export class ProductPurchase {
  productId = input.required<string>();
  stockQuantity = input.required<number>()

  addToCart = output<number>();
  selectedQuantity: number = 1;

  onAddToCart() {
 this.addToCart.emit(this.selectedQuantity)
  }

  increaseQuantity() {
    if(this.selectedQuantity < this.stockQuantity()) {
          this.selectedQuantity++
    }
  }

  decreaseQuantity() {
    if(this.selectedQuantity > 1) {
          this.selectedQuantity--
    }
  }
}
