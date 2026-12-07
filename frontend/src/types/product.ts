export type ProductImage = {
  id: number;
  url: string;
  is_main: boolean;
};

export type Product = {
  id: number;
  name: string;
  brand: string;
  description: string;
  style: string;
  price: string;
  image_url: string | null;
  stock_quantity: number;
  category_id: number | null;
  sku: string | null;
  images: ProductImage[]; 
};