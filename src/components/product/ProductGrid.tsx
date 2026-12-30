import ProductCard from "@/components/product/ProductCard";
import ProductCardSkeleton from "@/components/product/ProductCardSkeleton";
import { Product } from "@/types/product";

export default function ProductGrid({ products, loading = false }: { products: Product[]; loading?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-4 lg:grid-cols-3 xl:grid-cols-4">
      {loading
        ? Array.from({ length: 8 }, (_, i) => <ProductCardSkeleton key={i} />)
        : products.map((p) => <ProductCard key={p._id || p.id} product={p} />)}
    </div>
  );
}