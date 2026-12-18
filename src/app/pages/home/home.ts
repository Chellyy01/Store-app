import { Component } from '@angular/core';
// import { RouterLink } from '@angular/router';
import { HeroSection } from './components/hero-section/hero-section';
import { FeaturedCategory } from './components/featured-category/featured-category';
import { FeaturedProducts } from './components/featured-products/featured-products';
import { Product } from '../../models/product.model';

@Component({
  imports: [HeroSection, FeaturedCategory, FeaturedProducts],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  products: Product[] = [
    {
      id: '1',
      name: 'Product 1',
      slug: 'product-1',
      description: 'Description for Product 1',
      price: 19.99,
      image_url: 'src\\app\\karen-willis-holmes-McLuTG2t4UQ-unsplash.jpg',
      stock_quantity: 10,
      is_active: true,
      created_at: new Date().toISOString(),
      category: 'Category 1',
      isFeatured: true,
      isDiscounted: false,
    },
    {
      id: '2',
      name: 'Product 2',
      slug: 'product-2',
      description: 'Description for Product 2',
      price: 29.99,
      image_url: 'src\\app\\laura-chouette-WLSiDqaBeuc-unsplash.jpg',
      stock_quantity: 5,
      is_active: true,
      created_at: new Date().toISOString(),
      category: 'Category 2',
      isFeatured: true,
      isDiscounted: true,
    },
    {
      id: '3',
      name: 'Product 3',
      slug: 'product-3',
      description: 'Description for Product 3',
      price: 39.99,
      image_url: 'src\\app\\faith-yarn-Wr0TpKqf26s-unsplash.jpg',
      stock_quantity: 8,
      is_active: true,
      created_at: new Date().toISOString(),
      category: 'Category 1',
      isFeatured: true,
      isDiscounted: true,
    },
    {
      id: '4',
      name: 'Product 4',
      slug: 'product-4',
      description: 'Description for Product 4',
      price: 49.99,
      image_url: 'https://via.placeholder.com/150',
      stock_quantity: 12,
      is_active: true,
      created_at: new Date().toISOString(),
      category: 'Category 2',
      isFeatured: false,
      isDiscounted: false,
    },
    {
      id: '5',
      name: 'Product 5',
      slug: 'product-5',
      description: 'Description for Product 5',
      price: 59.99,
      image_url: 'src/app/engin-akyurt-5raPrOhbKQo-unsplash.jpg',
      stock_quantity: 15,
      is_active: true,
      created_at: new Date().toISOString(),
      category: 'Category 1',
      isFeatured: true,
      isDiscounted: false,
    }
  ]
}
