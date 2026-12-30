"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/product/ProductCard";
import { Product } from "@/types/product";
import { ArrowRight, Truck, ShieldCheck, Headphones, Star, ChevronRight, Gem, CreditCard, RefreshCcw, CheckCircle2 } from "lucide-react";

interface Review {
  _id: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: string;
  productName?: string;
  productSlug?: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isReviewsLoading, setIsReviewsLoading] = useState(true);

  // Backend se products fetch karein
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        
        if (data.success) {
          const formattedProducts = data.data.map((p: any) => ({
            ...p,
            id: p._id,
          }));
          setProducts(formattedProducts.slice(0, 4));
        }
      } catch (error) {
        console.error("Failed to fetch products", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Backend se latest 5 reviews fetch karein
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch("/api/reviews?limit=5");
        const data = await res.json();
        if (data.success) {
          setReviews(data.data || []);
        }
      } catch (error) {
        console.error("Failed to fetch reviews", error);
      } finally {
        setIsReviewsLoading(false);
      }
    };

    fetchReviews();
  }, []);

  return (
    <div className="bg-white">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-[550px] flex items-center overflow-hidden">
        <Image 
          src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1920&auto=format&fit=crop"
          alt="Hero Background"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 mx-auto w-[95%] max-w-[1600px]">
          <div className="max-w-2xl text-left">
            <span className="inline-block py-1 px-4 rounded-full bg-gold/20 text-gold border border-gold/50 text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-sm">
              Premium Ladies Fashion
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-white mb-6 drop-shadow-lg leading-tight">
              Elevate Your <br /> <span className="text-gold">Everyday Style</span>
            </h1>
            <p className="text-cream/90 text-lg md:text-xl mb-10 drop-shadow-md">
              Discover our exclusive collection of unstitched and embroidered suits, crafted with premium fabrics for the modern woman.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/shop" className="bg-maroon text-white px-8 py-4 rounded-md font-bold uppercase tracking-wider hover:bg-maroon-dark transition-colors shadow-lg cursor-pointer text-center">
                Shop Now
              </Link>
              <Link href="/about" className="bg-white/10 text-white backdrop-blur-md border border-white/30 px-8 py-4 rounded-md font-bold uppercase tracking-wider hover:bg-white hover:text-maroon transition-colors cursor-pointer text-center">
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST BADGES BAR */}
      <section className="bg-white border-b border-cream-dark py-8">
        <div className="mx-auto w-[95%] max-w-[1600px]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex flex-col items-center text-center gap-2">
              <Truck className="h-6 w-6 text-maroon" />
              <h3 className="font-semibold text-ink text-sm">Cash on Delivery</h3>
              <p className="text-xs text-ink/60">Nationwide COD</p>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <ShieldCheck className="h-6 w-6 text-maroon" />
              <h3 className="font-semibold text-ink text-sm">Premium Quality</h3>
              <p className="text-xs text-ink/60">100% Original Fabrics</p>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <Headphones className="h-6 w-6 text-maroon" />
              <h3 className="font-semibold text-ink text-sm">Fast Support</h3>
              <p className="text-xs text-ink/60">WhatsApp Assistance</p>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <Star className="h-6 w-6 text-maroon" />
              <h3 className="font-semibold text-ink text-sm">Top Rated</h3>
              <p className="text-xs text-ink/60">Trusted by Thousands</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="mx-auto w-[95%] max-w-[1600px]">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-maroon mb-4">Shop by Category</h2>
            <p className="text-ink/60 max-w-2xl mx-auto">Find your perfect fit by exploring our carefully curated collections.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link href="/shop" className="group relative h-[400px] rounded-xl overflow-hidden cursor-pointer shadow-sm">
              <Image src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop" alt="Unstitched" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl font-serif text-white mb-2">2 Piece Unstitched</h3>
                <span className="text-cream/80 text-sm flex items-center gap-1 group-hover:text-gold transition-colors">Shop Collection <ArrowRight className="h-4 w-4" /></span>
              </div>
            </Link>

            <Link href="/shop" className="group relative h-[400px] rounded-xl overflow-hidden cursor-pointer shadow-sm">
              <Image src="https://images.unsplash.com/photo-1583391733958-67060d75e382?q=80&w=800&auto=format&fit=crop" alt="Stitched" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl font-serif text-white mb-2">3 Piece Embroidered</h3>
                <span className="text-cream/80 text-sm flex items-center gap-1 group-hover:text-gold transition-colors">Shop Collection <ArrowRight className="h-4 w-4" /></span>
              </div>
            </Link>

            <Link href="/shop" className="group relative h-[400px] rounded-xl overflow-hidden cursor-pointer md:col-span-2 lg:col-span-1 shadow-sm">
              <Image src="https://images.unsplash.com/photo-1605763240000-7e93b172d754?q=80&w=800&auto=format&fit=crop" alt="Premium" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl font-serif text-white mb-2">Premium Lawn</h3>
                <span className="text-cream/80 text-sm flex items-center gap-1 group-hover:text-gold transition-colors">Shop Collection <ArrowRight className="h-4 w-4" /></span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS */}
      <section className="py-16 bg-white border-y border-cream-dark">
        <div className="mx-auto w-[95%] max-w-[1600px]">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-maroon mb-2">Featured Collection</h2>
              <p className="text-ink/60">Handpicked bestsellers just for you.</p>
            </div>
            <Link href="/shop" className="hidden sm:flex items-center gap-1 text-maroon font-semibold hover:text-maroon-dark transition-colors">
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          {isLoading ? (
            <div className="text-center py-10">
              <p className="text-ink/60">Loading Products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-ink/60">No products found. Please add products from the Admin panel.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          
          <div className="mt-8 text-center sm:hidden">
            <Link href="/shop" className="inline-block bg-maroon text-white px-6 py-3 rounded-md font-semibold">View All Products</Link>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="mx-auto w-[95%] max-w-[1600px]">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-maroon mb-4">Why Shop With Us?</h2>
            <p className="text-ink/60 max-w-2xl mx-auto">We are committed to providing you with the best shopping experience from start to finish.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border border-cream-dark p-8 rounded-xl text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 mx-auto bg-maroon text-gold rounded-full flex items-center justify-center mb-4">
                <Gem className="h-7 w-7" />
              </div>
              <h3 className="font-serif text-xl text-maroon mb-2">Premium Fabrics</h3>
              <p className="text-sm text-ink/60 leading-relaxed">We source only the highest quality lawn, linen, and chiffon for our collections.</p>
            </div>

            <div className="bg-white border border-cream-dark p-8 rounded-xl text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 mx-auto bg-maroon text-gold rounded-full flex items-center justify-center mb-4">
                <CreditCard className="h-7 w-7" />
              </div>
              <h3 className="font-serif text-xl text-maroon mb-2">Secure Shopping</h3>
              <p className="text-sm text-ink/60 leading-relaxed">Shop with confidence knowing your data is safe and secure with us.</p>
            </div>

            <div className="bg-white border border-cream-dark p-8 rounded-xl text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 mx-auto bg-maroon text-gold rounded-full flex items-center justify-center mb-4">
                <Truck className="h-7 w-7" />
              </div>
              <h3 className="font-serif text-xl text-maroon mb-2">Fast Delivery</h3>
              <p className="text-sm text-ink/60 leading-relaxed">Enjoy nationwide Cash on Delivery with quick dispatch times.</p>
            </div>

            <div className="bg-white border border-cream-dark p-8 rounded-xl text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 mx-auto bg-maroon text-gold rounded-full flex items-center justify-center mb-4">
                <RefreshCcw className="h-7 w-7" />
              </div>
              <h3 className="font-serif text-xl text-maroon mb-2">Easy Returns</h3>
              <p className="text-sm text-ink/60 leading-relaxed">Not satisfied? We offer a hassle-free return policy for your peace of mind.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS (Real Reviews) */}
      <section className="py-16 bg-white border-y border-cream-dark">
        <div className="mx-auto w-[95%] max-w-[1600px]">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-maroon mb-4">What Our Customers Say</h2>
            <p className="text-ink/60 max-w-2xl mx-auto">We take pride in providing the best shopping experience.</p>
          </div>

          {isReviewsLoading ? (
            <div className="text-center py-10">
              <p className="text-ink/60">Loading reviews...</p>
            </div>
          ) : reviews.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-ink/60">Be the first to review a product!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((review) => (
                <div key={review._id} className="bg-cream p-8 rounded-xl border border-cream-dark shadow-sm flex flex-col">
                  <div className="flex text-gold mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-5 w-5 ${
                          star <= review.rating ? "fill-current" : "text-gold/30"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-ink/70 italic text-sm mb-6 flex-1">"{review.comment}"</p>
                  
                  {review.productName && (
                    <div className="mb-4">
                      {review.productSlug ? (
                        <Link
                          href={`/products/${review.productSlug}`}
                          className="text-xs text-maroon font-medium hover:underline"
                        >
                          {review.productName}
                        </Link>
                      ) : (
                        <span className="text-xs text-maroon font-medium">{review.productName}</span>
                      )}
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-maroon shadow-sm">
                      {review.customerName?.charAt(0).toUpperCase() || "?"}
                    </div>
                    <div>
                      <h4 className="font-bold text-ink text-sm">{review.customerName}</h4>
                      <p className="text-xs text-ink/50">
                        {new Date(review.createdAt).toLocaleDateString("en-PK", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 7. BRAND STORY SECTION */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="mx-auto w-[95%] max-w-[1600px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-lg border border-cream-dark">
              <Image 
                src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop"
                alt="AH Collection Story"
                fill
                className="object-cover object-center"
              />
            </div>

            <div className="space-y-6">
              <span className="inline-block py-1 px-4 rounded-full bg-maroon/10 text-maroon text-xs font-bold tracking-widest uppercase">
                Our Heritage
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-maroon leading-tight">
                Crafting Elegance <br/> Since Day One
              </h2>
              <p className="text-ink/70 leading-relaxed text-lg">
                At AH Collection, we believe that true style is a reflection of inner confidence. Based in the heart of Faisalabad, we have dedicated ourselves to sourcing the finest fabrics and creating designs that empower women across Pakistan.
              </p>
              <ul className="space-y-4 pt-2">
                <li className="flex items-center gap-3 text-ink/80 font-medium">
                  <CheckCircle2 className="h-6 w-6 text-maroon shrink-0" /> Authentic & Top-Quality Fabrics
                </li>
                <li className="flex items-center gap-3 text-ink/80 font-medium">
                  <CheckCircle2 className="h-6 w-6 text-maroon shrink-0" /> Unique & Elegant Designs
                </li>
                <li className="flex items-center gap-3 text-ink/80 font-medium">
                  <CheckCircle2 className="h-6 w-6 text-maroon shrink-0" /> Nationwide Delivery
                </li>
              </ul>
              <div className="pt-4">
                <Link href="/about" className="inline-block bg-maroon text-white px-8 py-3.5 rounded-md font-bold uppercase tracking-wider hover:bg-maroon-dark transition-colors cursor-pointer">
                  Discover Our Story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}