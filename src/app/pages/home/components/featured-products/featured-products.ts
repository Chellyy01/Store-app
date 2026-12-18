import { Component, input } from '@angular/core';
import { Product } from '../../../../models/product.model';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-featured-products',
  styleUrl: './featured-products.css',
  templateUrl: './featured-products.html',
})
export class FeaturedProducts {
  
  featuredProducts = input<Product[]>([]);
}
