import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SupabaseService } from './services/supabase.service';
import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/footer/footer';
import { ProductDetails } from './pages/products/product-details/product-details';

@Component({
  imports: [RouterOutlet, Navbar, Footer, ProductDetails],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Store-app');

  private supabaseService = inject(SupabaseService);
}
