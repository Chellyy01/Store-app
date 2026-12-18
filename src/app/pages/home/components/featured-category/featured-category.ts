import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Category } from '../../../../models/category.model';

@Component({
  imports: [RouterLink],
  selector: 'app-featured-category',
  styleUrl: './featured-category.css',
  templateUrl: './featured-category.html',
})
export class FeaturedCategory {
  featuredCategory = input<Category[]>([]);
}
