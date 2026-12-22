import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MockProducts } from '../../../data/mock-data';
import { Product } from '../../../models/product.model';
import { ProductGallery } from './components/product-gallery/product-gallery';
import { ProductPurchase } from './components/product-purchase/product-purchase';
import { ProductInformation } from './components/product-information/product-information';

@Component({
  imports: [RouterLink, ProductGallery, ProductPurchase, ProductInformation],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  products:Product[] = MockProducts;

  activatedRoute = inject(ActivatedRoute);

  productSlug: string | null = this.activatedRoute.snapshot.paramMap.get('slug');

  product = this.products.find((p) => p.slug === this.productSlug);

  onAddToCart(quantity: number) {
    console.log(quantity, this.product?.id)
    
  }

}
