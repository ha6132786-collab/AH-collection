
"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/product/ProductCard";
import ProductCardSkeleton from "@/components/product/ProductCardSkeleton";
import { Product } from "@/types/product";
import {
  Truck,
  ShieldCheck,
  Headphones,
  Star,
  ChevronRight,
  ChevronLeft,
  Gem,
  CreditCard,
  RefreshCcw,
  CheckCircle2,
} from "lucide-react";

const SHOW_TESTIMONIALS = true;

const HERO_IMAGE =
  "https://res.cloudinary.com/rv9azr4u/image/upload/v1798654466/Home_page-Hero-section.jpg";

interface Review {
  _id: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: string;
  productName?: string;
  productSlug?: string;
}

interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  isActive: boolean;
}

const badges = [
  { icon: Truck, title: "Cash on Delivery", text: "Nationwide COD" },
  { icon: ShieldCheck, title: "Premium Quality", text: "100% Original Fabrics" },
  { icon: Headphones, title: "Fast Support", text: "WhatsApp Assistance" },
  { icon: Star, title: "Top Rated", text: "Trusted by Thousands" },
];

const reasons = [
  {
    icon: Gem,
    title: "Premium Fabrics",
    text: "We source only the highest quality lawn, linen, and chiffon for our collections.",
  },
  {
    icon: CreditCard,
    title: "Secure Shopping",
    text: "Shop with confidence knowing your data is safe and secure with us.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    text: "Enjoy nationwide Cash on Delivery with quick dispatch times.",
  },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    text: "Not satisfied? We offer a hassle-free return policy for your peace of mind.",
  },
];

const heading = "font-serif text-2xl font-bold text-black md:text-4xl";

const arrow =
  "flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-neutral-100 text-black hover:bg-neutral-200";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [reviews, setReviews] = useState<Review[]>([]);
  const [isReviewsLoading, setIsReviewsLoading] = useState(true);

  const [categories, setCategories] = useState<Category[]>([]);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);

  const carouselRef = useRef<HTMLDivElement>(null);

  // Fetch products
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

  // Fetch reviews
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

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/categories");
        const data = await res.json();

        if (data.success) {
          setCategories(
            (data.data || []).filter((c: Category) => c.isActive)
          );
        }
      } catch (error) {
        console.error("Failed to fetch categories", error);
      } finally {
        setIsCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const scrollCarousel = (direction: "left" | "right") => {
    if (!carouselRef.current) return;

    const container = carouselRef.current;
    const scrollAmount = container.clientWidth * 0.85;

    container.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="bg-white">

      {/* HERO SECTION */}
      <section className="relative w-full overflow-hidden">

        {/* MOBILE IMAGE */}
        <div className="relative h-[350px] w-full bg-[#ead7c3] sm:h-[400px] md:hidden">
          <Image
            src={HERO_IMAGE}
            alt="AH Collection Premium Maroon Embroidered Suit"
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "70% center" }}
          />
        </div>

        {/* DESKTOP BACKGROUND IMAGE */}
        <div className="absolute inset-0 hidden md:block">
          <Image
            src={HERO_IMAGE}
            alt="AH Collection Premium Maroon Embroidered Suit"
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "right top" }}
          />
        </div>

        {/* HERO TEXT CONTENT */}
        <div className="relative z-10 bg-white px-4 py-8 sm:px-6 md:absolute md:inset-0 md:flex md:items-center md:bg-transparent md:px-0 md:py-0">
          <div className="container-page mx-auto w-full">
            <div className="max-w-2xl text-left">

              {/* Badge */}
              <span className="mb-4 inline-block rounded-full border border-[#6f2638]/30 bg-[#6f2638]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[#6f2638] sm:text-xs md:mb-6">
                Premium Ladies Fashion
              </span>

              {/* Heading */}
              <h1 className="mb-4 font-serif text-3xl font-black leading-tight text-black sm:text-4xl md:mb-6 md:text-5xl lg:text-7xl">
                Elevate Your{" "}
                <br className="hidden sm:block" />
                <span className="text-[#6f2638]">
                  Everyday Style
                </span>
              </h1>

              {/* Description */}
              <p className="mb-6 max-w-xl text-sm leading-relaxed text-neutral-700 sm:text-base md:mb-10 md:text-lg lg:text-xl">
                Discover our exclusive collection of unstitched and
                embroidered suits, crafted with premium fabrics for
                the modern woman.
              </p>

              {/* Buttons */}
              <div className="flex flex-col gap-3 sm:flex-row md:gap-4">
                <Link
                  href="/shop"
                  className="rounded-md bg-black px-6 py-3 text-center text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-neutral-800 md:px-8 md:py-4 md:text-base"
                >
                  Shop Now
                </Link>

                <Link
                  href="/about"
                  className="rounded-md border border-black px-6 py-3 text-center text-sm font-bold uppercase tracking-wider text-black transition-colors hover:bg-black hover:text-white md:px-8 md:py-4 md:text-base"
                >
                  Our Story
                </Link>
              </div>

            </div>
          </div>
        </div>

        {/* DESKTOP HERO HEIGHT */}
        <div className="hidden md:block md:h-[650px] lg:h-[700px]" />
      </section>

      {/* TRUST BADGES */}
      <section className="border-b border-neutral-200 py-6">
        <div className="container-page grid grid-cols-2 gap-6 md:grid-cols-4">
          {badges.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex flex-col items-center gap-1 text-center"
            >
              <Icon className="h-6 w-6 text-black" />
              <h3 className="text-sm font-semibold text-black">{title}</h3>
              <p className="text-xs text-neutral-500">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="py-12 md:py-20">
        <div className="container-page">

          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className={heading}>Shop by category</h2>

            {categories.length > 0 && (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => scrollCarousel("left")}
                  aria-label="Previous categories"
                  className={arrow}
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollCarousel("right")}
                  aria-label="Next categories"
                  className={arrow}
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>

          {isCategoriesLoading ? (
            <div className="flex gap-3 overflow-hidden md:gap-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="aspect-[4/5] w-[80%] shrink-0 animate-pulse bg-neutral-200 sm:w-[48%] lg:w-[32%]"
                />
              ))}
            </div>
          ) : categories.length === 0 ? (
            <p className="py-10 text-center text-neutral-500">
              No categories available yet.
            </p>
          ) : (
            <div
              ref={carouselRef}
              className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth md:gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {categories.map((category) => (
                <Link
                  key={category._id}
                  href={`/collections/${category.slug}`}
                  className="group relative aspect-[4/5] w-[80%] shrink-0 snap-start overflow-hidden bg-black sm:w-[48%] lg:w-[32%]"
                >
                  {category.image && (
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      sizes="(max-width: 640px) 80vw, (max-width: 1024px) 48vw, 32vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                  <div className="absolute inset-x-5 bottom-5">
                    <h3 className="mb-3 line-clamp-2 font-serif text-2xl font-bold text-white">
                      {category.name}
                    </h3>

                    <span className="inline-block rounded-full bg-white px-5 py-2 text-sm font-semibold text-black">
                      Shop
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FEATURED COLLECTION */}
      <section className="pb-12 md:pb-20">
        <div className="container-page">

          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className={heading}>Featured collection</h2>

            <Link
              href="/shop"
              className="hidden shrink-0 font-semibold text-black underline underline-offset-4 sm:block"
            >
              View all
            </Link>
          </div>

          {!isLoading && products.length === 0 ? (
            <p className="py-10 text-center text-neutral-500">
              No products found. Please add products from the Admin panel.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-4 lg:grid-cols-4">
              {isLoading
                ? [1, 2, 3, 4].map((i) => (
                    <ProductCardSkeleton key={i} />
                  ))
                : products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
            </div>
          )}

          <Link
            href="/shop"
            className="mt-8 flex h-12 items-center justify-center rounded-full bg-black font-semibold text-white sm:hidden"
          >
            View all products
          </Link>
        </div>
      </section>

      {/* WHY SHOP WITH US */}
      <section className="bg-neutral-100 py-12 md:py-20">
        <div className="container-page">
          <h2 className={`${heading} mb-8`}>
            Why shop with us?
          </h2>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="mb-3 h-8 w-8 text-black" />

                <h3 className="mb-1 font-serif text-lg font-bold text-black">
                  {title}
                </h3>

                <p className="text-sm leading-relaxed text-neutral-600">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER TESTIMONIALS */}
      {SHOW_TESTIMONIALS && (
        <section className="py-12 md:py-20">
          <div className="container-page">

            <h2 className={`${heading} mb-8`}>
              What our customers say
            </h2>

            {isReviewsLoading ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-48 animate-pulse bg-neutral-200"
                  />
                ))}
              </div>
            ) : reviews.length === 0 ? (
              <p className="py-10 text-center text-neutral-500">
                Be the first to review a product!
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {reviews.map((review) => (
                  <div
                    key={review._id}
                    className="flex flex-col border border-neutral-200 p-6"
                  >
                    <div
                      className="mb-3 flex"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-4 w-4 ${
                            star <= review.rating
                              ? "fill-black text-black"
                              : "text-neutral-300"
                          }`}
                        />
                      ))}
                    </div>

                    <p className="mb-4 flex-1 text-sm text-neutral-700">
                      “{review.comment}”
                    </p>

                    {review.productName &&
                      (review.productSlug ? (
                        <Link
                          href={`/products/${review.productSlug}`}
                          className="mb-3 text-xs font-medium text-black underline"
                        >
                          {review.productName}
                        </Link>
                      ) : (
                        <span className="mb-3 text-xs font-medium text-black">
                          {review.productName}
                        </span>
                      ))}

                    <h4 className="text-sm font-bold text-black">
                      {review.customerName}
                    </h4>

                    <p className="text-xs text-neutral-500">
                      {new Date(review.createdAt).toLocaleDateString(
                        "en-PK",
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        }
                      )}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* BRAND STORY */}
      <section className="border-t border-neutral-200 py-12 md:py-20">
        <div className="container-page grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">

          <div className="relative h-[360px] overflow-hidden lg:h-[520px]">
            <Image
              src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop"
              alt="AH Collection Story"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>

          <div>
            <h2 className={heading}>
              Crafting elegance since day one
            </h2>

            <p className="mt-4 leading-relaxed text-neutral-600">
              At AH Collection, we believe that true style is a reflection
              of inner confidence. We have dedicated ourselves to sourcing
              the finest fabrics and creating designs that empower women
              across Pakistan.
            </p>

            <ul className="my-6 space-y-3">
              {[
                "Authentic & Top-Quality Fabrics",
                "Unique & Elegant Designs",
                "Nationwide Delivery",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 font-medium text-black"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <Link
              href="/about"
              className="inline-flex h-12 items-center rounded-full bg-black px-8 font-semibold text-white hover:bg-neutral-800"
            >
              Discover our story
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
