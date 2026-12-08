import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  placeholder = input('Rechercher...');
  categories = input<string[]>([]);
  selectedCategory = input('');

  searchChange = output<string>();
  categoryChange = output<string>();

  onSearch(event: globalThis.Event): void {
    this.searchChange.emit((event.target as HTMLInputElement).value);
  }

  onCategory(event: globalThis.Event): void {
    this.categoryChange.emit((event.target as HTMLSelectElement).value);
  }
}
