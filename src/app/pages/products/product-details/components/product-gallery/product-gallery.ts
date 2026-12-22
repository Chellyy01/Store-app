import { Component, input, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-product-gallery',
  styleUrl: './product-gallery.css',
  templateUrl: './product-gallery.html',
})
export class ProductGallery {
  images = input.required<string[]>()
  productName = input.required<string>()

  selectedImageIndex = signal(0)

  selectImage(index: number) {
    this.selectedImageIndex.set(index)
  }
}
