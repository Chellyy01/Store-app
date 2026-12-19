import { Component, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-search-bar',
  styleUrl: './search-bar.css',
  templateUrl: './search-bar.html',
})
export class SearchBar {
  searchQuery: string = '';
  searchQueryChanged = output<string>();

  onSearchQueryChange(query: string) {
    this.searchQueryChanged.emit(query);
  }
}
