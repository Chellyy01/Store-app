import { Component, input, output } from '@angular/core';
import { Category } from '../../../../models/category.model';

type CategorySelection = Category['id'] | 'all';

@Component({
  imports: [],
  selector: 'app-category-filter',
  styleUrl: './category-filter.css',
  templateUrl: './category-filter.html',
})
export class CategoryFilter {
  productCategory = input.required<Category[]>();

  productCategorySelected = output<CategorySelection>();

  onCategorySelected(categoryId: CategorySelection) {
    this.productCategorySelected.emit(categoryId);
  }
}
