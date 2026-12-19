import { Component, input, output } from '@angular/core';
import { SortOption, SortValue } from '../../../../models/sort.model';

@Component({
  imports: [],
  selector: 'app-sorting',
  styleUrl: './sorting.css',
  templateUrl: './sorting.html',
})
export class Sorting {
  sortingOptions = input.required<SortOption[]>()
  selectedSortOption = input<SortValue>()
  selectedSortOptionChange = output<SortValue>();

  onSortOptionSelected(sortValue: SortValue) {
    this.selectedSortOptionChange.emit(sortValue);
  }
}
