import { Component, input } from '@angular/core';
import { Product } from '../../../../models/product.model';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductCard } from '../../../../shared/product-card/product-card';

@Component({
  imports: [CommonModule, RouterLink, ProductCard],
  selector: 'app-featured-products',
  styleUrl: './featured-products.css',
  templateUrl: './featured-products.html',
})
export class FeaturedProducts {
  
  featuredProducts = input<Product[]>([]);
}
