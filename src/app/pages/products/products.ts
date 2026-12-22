import { Component, inject } from '@angular/core';
import { MockCategories, MockProducts } from '../../data/mock-data';
import { Product } from '../../models/product.model';
import { ProductCard } from '../../shared/product-card/product-card';
import { CategoryFilter } from './components/category-filter/category-filter';
import { Category } from '../../models/category.model';
import { Sorting } from './components/sorting/sorting';
import { SortOption, SortValue } from '../../models/sort.model';
import { SearchBar} from '../products/components/search-bar/search-bar';
import { Pagination } from './components/pagination/pagination';
import { ProductService } from '../../services/product';

@Component({
  imports: [ProductCard, CategoryFilter, Sorting, SearchBar, Pagination],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  produceService = inject(ProductService)

  products: Product[] = MockProducts;
  productCategory: Category[] = MockCategories;

  selectedCategory: Category['id'] | 'all' = 'all';

  onCategorySelected(categoryId: Category['id'] | 'all') {
    this.selectedCategory = categoryId;
    this.currentPage = 1; // Reset to the first page when the category changes
  }

  filteredProducts(): Product[] {
    if (this.selectedCategory === 'all') {
      return this.products;
    }
    return this.products.filter(
      (product) => product.category === this.selectedCategory
    );
  }

  /////////// sorting logic

  sortingOptions: SortOption[] = [
    { label: 'Default', value: 'default' },
    { label: 'Price: Low to High', value: 'price-asc' },
    { label: 'Price: High to Low', value: 'price-desc' },
    { label: 'Name: A to Z', value: 'name-asc' },
    { label: 'Name: Z to A', value: 'name-desc' },
    
  ];

  selectedSortOption: SortValue = 'default';

  onSortOptionSelected(sortOption: SortValue) {
    this.selectedSortOption = sortOption;
    this.currentPage = 1; // Reset to the first page when the sort option changes
  }

  sortedProducts(): Product[] {
    const productsToSort = this.filteredProducts();

    switch (this.selectedSortOption) {
      case 'price-asc':
        return [...productsToSort].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...productsToSort].sort((a, b) => b.price - a.price);
      case 'name-asc':
        return [...productsToSort].sort((a, b) =>
          a.name.localeCompare(b.name)
        );
      case 'name-desc':
        return [...productsToSort].sort((a, b) =>
          b.name.localeCompare(a.name)
        );
      default:
        return [...productsToSort];
    }
  }

  ///////search logic

  searchQuery: string = '';

  onSearchQueryChanged(query: string) {
    this.searchQuery = query;
    this.currentPage = 1; // Reset to the first page when the search query changes
  }

  searchedProducts(): Product[] {
    const productsToSearch = this.sortedProducts();

    if (!this.searchQuery.trim()) {
      return productsToSearch;
    }

    const lowerCaseQuery = this.searchQuery.toLowerCase();

    return productsToSearch.filter((product) =>
      product.name.toLowerCase().includes(lowerCaseQuery)
    );
  }

  //// Pagination logic
  
  currentPage: number = 1;
  productsPerPage: number = 2;

  onPageChange(page: number) {
    this.currentPage = page;
  }

  totalPages(): number {
    return Math.ceil(this.searchedProducts().length / this.productsPerPage);
  }

  pageNumbersToDisplay(): number[] {
    const totalPages = this.totalPages();
    const pageNumbers: number[] = [];

    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(i);
    }

    return pageNumbers;
  }

  paginatedProducts(): Product[] {
    const startIndex = (this.currentPage - 1) * this.productsPerPage;
    const endIndex = startIndex + this.productsPerPage;

    return this.searchedProducts().slice(startIndex, endIndex);
  }

  firstProductIndex(): number {
    if (this.searchedProducts().length === 0) {
      return 0;
    }
    return (this.currentPage - 1) * this.productsPerPage + 1;
  }

  lastProductIndex(): number {
    const lastIndex = this.currentPage * this.productsPerPage;
    return Math.min(lastIndex, this.searchedProducts().length);
  }
}
