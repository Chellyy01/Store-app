import { inject, Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    products = inject(SupabaseService)

    async getProducts() {
        try {
            const { data, error } = await this.products.client.from('products').select('*');
            if (error) {
                throw error;
            }
            return data
        }
        catch (error) {
            console.log(error);
            throw error;
        }

    }

}
