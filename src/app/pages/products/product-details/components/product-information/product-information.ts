import { Component, input } from '@angular/core';
import { Product } from '../../../../../models/product.model';

@Component({
  imports: [],
  selector: 'app-product-information',
  styleUrl: './product-information.css',
  templateUrl: './product-information.html',
})
export class ProductInformation {
//   productName = input.required<string>()
//   productDescription = input.required<string>()
//   productPrice = input.required<number>()
// productDiscount = input.required<number>()
// productStock = input.required<number>()
// productCategory = input.required<string>()

product = input.required<Product>()
}
