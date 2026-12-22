export interface Product {
    id:	string;
    name:	string;
    slug:	string;
    description:	string;
    price:	number;
    image_url:	string;
    images: string[]
    stock_quantity:	number;
    is_active:	boolean;
    created_at:	string;
    category:	string;
    isFeatured: boolean;
    isDiscounted: boolean;
    discountPercentage?: number;
}