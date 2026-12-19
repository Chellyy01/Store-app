import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-pagination',
  styleUrl: './pagination.css',
  templateUrl: './pagination.html',
})
export class Pagination {
  currentPage = input.required<number>();
  totalPages = input.required<number>();
  pageNumbers = input.required<number[]>();

  firstProduct = input.required<number>()
  lastProduct = input.required<number>();
  totalProducts = input.required<number>();

  pageChanged = output<number>();

  onPageChange(page: number) {
    this.pageChanged.emit(page);
  }

  
}
