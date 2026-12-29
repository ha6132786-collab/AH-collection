export interface Product {
  id: string;
  _id?: string;
  slug: string;
  name: string;
  description: string;
  longDescription?: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  category: string;
  fabric?: string;
  work?: string;
  inStock: boolean;
}