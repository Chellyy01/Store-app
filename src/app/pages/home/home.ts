import { Component } from '@angular/core';
// import { RouterLink } from '@angular/router';
import { HeroSection } from './components/hero-section/hero-section';
import { FeaturedCategory } from './components/featured-category/featured-category';
import { FeaturedProducts } from './components/featured-products/featured-products';
import { Product } from '../../models/product.model';
import { Category } from '../../models/category.model';
import { MockCategories, MockProducts } from '../../data/mock-data';

@Component({
  imports: [HeroSection, FeaturedCategory, FeaturedProducts],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  products: Product[] = MockProducts;

  productsCategory: Category[] = MockCategories;
}
      
