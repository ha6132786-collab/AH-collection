import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "1",
    slug: "2pc-unstitched-lawn-maroon-floral",
    name: "2PC Unstitched Lawn",
    description: "Elevate your everyday wardrobe with this beautifully printed 2 piece unstitched lawn suit. The deep maroon base is adorned with intricate floral motifs, making it an ideal choice for casual and semi formal wear.",
    longDescription: "Premium quality digital printed lawn shirt paired with a matching printed trouser. Lightweight and breathable fabric, ideal for the Pakistani summer climate. The intricate floral design adds a touch of elegance to your daily wear.",
    price: 3500,
    compareAtPrice: 4500,
    images: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583391733958-67060d75e382?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1605763240000-7e93b172d754?q=80&w=800&auto=format&fit=crop"
    ],
    category: "2PC Unstitched Lawn",
    fabric: "Premium Lawn",
    work: "Digital Floral Print",
    inStock: true,
  },
];

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const getFeaturedProducts = () => products.slice(0, 4);