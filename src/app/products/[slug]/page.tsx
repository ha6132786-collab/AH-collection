"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Heart, Minus, Plus, Share2, Star } from "lucide-react";
import { formatPrice, calculateDiscount } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { whatsappLink } from "@/lib/config";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Product } from "@/types/product";

interface Review {
  _id: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

const tabs = ["description", "reviews", "shipping"];
const field = "w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-base outline-none focus:border-black focus:ring-1 focus:ring-black";

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { addToCart } = useCart();

  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [categories, setCategories] = useState<{ name: string; slug: string }[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => data.success && setCategories(data.data || []))
      .catch((err) => console.error("Failed to fetch categories", err));
  }, []);

  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [mainImage, setMainImage] = useState("/placeholder.jpg");
  const [failedImage, setFailedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewForm, setReviewForm] = useState({ name: "", rating: 5, comment: "" });
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/slug/${slug}`);
        const data = await res.json();
        if (data.success) {
          const formattedProduct = {
            ...data.data,
            id: data.data._id || data.data.id,
            slug: data.data.slug || slug,
          };
          setProduct(formattedProduct);
          setMainImage(formattedProduct.images?.[0] || "/placeholder.jpg");
          if (formattedProduct.id) {
            fetchReviews(formattedProduct.id);
          }
        } else {
          setError(data.message || "Product not found");
        }
      } catch (err: any) {
        console.error("Failed to fetch product", err);
        setError("Failed to load product.");
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetchProduct();
  }, [slug]);

  const fetchReviews = async (productId: string) => {
    try {
      const res = await fetch(`/api/reviews?productId=${productId}`);
      const data = await res.json();
      if (data.success) setReviews(data.data);
    } catch (error) {
      console.error("Failed to fetch reviews", error);
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;
    setIsSubmittingReview(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          customerName: reviewForm.name,
          rating: reviewForm.rating,
          comment: reviewForm.comment,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setReviews([data.data, ...reviews]);
        setReviewForm({ name: "", rating: 5, comment: "" });
      }
    } catch (error) {
      console.error("Failed to submit review", error);
    } finally {
      setIsSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="container-page grid animate-pulse grid-cols-1 gap-8 py-8 md:grid-cols-2">
        <div className="aspect-[3/4] w-full bg-neutral-200" />
        <div className="space-y-4">
          <div className="h-8 w-3/4 rounded bg-neutral-200" />
          <div className="h-6 w-1/3 rounded bg-neutral-200" />
          <div className="h-24 w-full rounded bg-neutral-200" />
          <div className="h-14 w-full rounded-full bg-neutral-200" />
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="font-serif text-2xl text-black">{error || "Product Not Found"}</h1>
        <Link href="/shop" className="inline-flex h-12 items-center rounded-full bg-black px-8 font-semibold text-white">
          Back to shop
        </Link>
      </div>
    );
  }

  const discount = calculateDiscount(product.price, product.compareAtPrice);
  const isOutOfStock = product.inStock === false;
  const showImage = mainImage !== "/placeholder.jpg" && mainImage !== failedImage;

  const inWishlist = isInWishlist(product.id);
  const category = categories.find(
    (c) => c.name === product.category || c.slug === product.category
  );
  const categoryHref = category ? `/collections/${category.slug}` : "/shop";
  const isThreePiece = /3\s*-?\s*(pc|piece)/i.test(`${product.category} ${product.name}`);

  const toggleWishlist = () => {
    if (inWishlist) removeFromWishlist(product.id);
    else addToWishlist(product);
  };

  const shareNative = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url: window.location.href });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // user ne share cancel kiya
    }
  };

  const shareOn = (base: string) =>
    window.open(base + encodeURIComponent(window.location.href), "_blank", "noopener,noreferrer");

  return (
    <div className="container-page py-6 md:py-10">
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-neutral-500">
        <Link href="/" className="hover:text-black">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href={categoryHref} className="hover:text-black">{product.category}</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="max-w-[200px] truncate text-black">{product.name}</span>
      </nav>

      <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-12 lg:gap-12">
        <div className="flex min-w-0 flex-col-reverse gap-3 self-start md:col-span-7 md:flex-row">
          {product.images && product.images.length > 1 && (
            <div className="flex shrink-0 gap-2 overflow-x-auto md:flex-col">
              {product.images.map((img, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setMainImage(img)}
                  aria-label={`Show image ${idx + 1}`}
                  className={`relative h-20 w-16 shrink-0 cursor-pointer overflow-hidden border-2 md:h-24 md:w-20 ${mainImage === img ? "border-black" : "border-transparent"}`}
                >
                  <Image src={img} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
          <div className="relative aspect-[3/4] w-full min-w-0 overflow-hidden bg-neutral-100 md:flex-1">
            {showImage ? (
              <Image
                src={mainImage}
                alt={product.name}
                fill
                priority
                onError={() => setFailedImage(mainImage)}
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-cover object-center"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-black p-6 text-center font-serif text-3xl font-bold text-white">
                {product.name}
              </div>
            )}
          </div>
        </div>

        <div className="md:col-span-5">
          <h1 className="mb-3 font-serif text-2xl font-bold text-black sm:text-4xl">{product.name}</h1>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="text-2xl font-bold text-black">{formatPrice(product.price)}</span>
            {product.compareAtPrice ? (
              <span className="text-lg text-neutral-500 line-through">{formatPrice(product.compareAtPrice)}</span>
            ) : null}
            {discount ? <span className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">-{discount}%</span> : null}
          </div>
          <p className="mb-6 text-sm leading-relaxed text-neutral-700">{product.description}</p>
          <ul className="mb-6 space-y-2 text-sm text-neutral-700">
            <li><b className="text-black">Fabric:</b> {product.fabric || "N/A"}</li>
            <li><b className="text-black">Work:</b> {product.work || "N/A"}</li>
            <li><b className="text-black">Type:</b> {product.category}</li>
            <li><b className="text-black">Occasion:</b> Festive, Wedding & Formal Wear</li>
          </ul>

          {isOutOfStock ? (
            <div className="mb-3 flex h-14 items-center justify-center rounded-full bg-neutral-200 font-semibold text-neutral-500">
              Out of stock
            </div>
          ) : (
            <div className="mb-3 flex gap-3">
              <div className="flex h-14 items-center rounded-full border border-neutral-300">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((q) => (q > 1 ? q - 1 : 1))} className="h-full cursor-pointer px-4"><Minus className="h-4 w-4" /></button>
                <span className="w-6 text-center text-sm font-semibold">{quantity}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((q) => q + 1)} className="h-full cursor-pointer px-4"><Plus className="h-4 w-4" /></button>
              </div>
              <button type="button" onClick={() => addToCart(product, quantity)} className="h-14 flex-1 cursor-pointer rounded-full bg-black font-semibold text-white hover:bg-neutral-800">
                Add to cart
              </button>
            </div>
          )}

          <a
            href={whatsappLink(`I want to order: ${product.name} for ${formatPrice(product.price)}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-3 flex h-14 items-center justify-center gap-2 rounded-full border border-black font-semibold text-black hover:bg-black hover:text-white"
          >
            <WhatsAppIcon className="h-5 w-5" /> Order on WhatsApp
          </a>

          {/* Wishlist + Share section (updated) */}
          <button
            type="button"
            onClick={toggleWishlist}
            className="mb-6 flex h-12 w-full cursor-pointer items-center justify-center gap-2 text-sm font-semibold text-black"
          >
            <Heart className={`h-4 w-4 ${inWishlist ? "fill-current" : ""}`} />
            {inWishlist ? "Remove from wishlist" : "Add to wishlist"}
          </button>

          <div className="space-y-3 border-t border-neutral-200 pt-4 text-xs text-neutral-500">
            <p><b className="text-black">Category:</b> {product.category}</p>
            <div className="flex items-center gap-4">
              <b className="text-black">Share:</b>
              <button
                type="button"
                aria-label="Share"
                onClick={shareNative}
                className="cursor-pointer hover:text-black"
              >
                <Share2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Share on Facebook"
                onClick={() => shareOn("https://www.facebook.com/sharer/sharer.php?u=")}
                className="cursor-pointer text-sm font-bold hover:text-black"
              >
                f
              </button>
              <button
                type="button"
                aria-label="Share on X"
                onClick={() => shareOn("https://twitter.com/intent/tweet?url=")}
                className="cursor-pointer text-sm font-bold hover:text-black"
              >
                t
              </button>
              <button
                type="button"
                aria-label="Share on LinkedIn"
                onClick={() => shareOn("https://www.linkedin.com/sharing/share-offsite/?url=")}
                className="cursor-pointer text-sm font-bold hover:text-black"
              >
                in
              </button>
              {copied && <span role="status">Link copied</span>}
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-6 overflow-x-auto border-b border-neutral-200">
        {tabs.map((tab) => (
          <button
            type="button"
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`shrink-0 cursor-pointer border-b-2 py-4 text-sm font-semibold capitalize ${activeTab === tab ? "border-black text-black" : "border-transparent text-neutral-500"}`}
          >
            {tab}{tab === "reviews" ? ` (${reviews.length})` : ""}
          </button>
        ))}
      </div>

      <div className="max-w-3xl py-6 text-sm leading-relaxed text-neutral-700">
        {activeTab === "description" && (
          <>
            <p className="mb-6 whitespace-pre-line">{product.longDescription || product.description}</p>
            <h4 className="mb-3 text-base font-bold text-black">What&apos;s included in the box</h4>
            <ul className="list-disc space-y-2 pl-5">
              <li>1 x Unstitched Shirt Piece</li>
              <li>1 x Unstitched Trouser Piece</li>
              {isThreePiece && <li>1 x Dupatta</li>}
              <li>Care Instructions Included</li>
            </ul>
          </>
        )}

        {activeTab === "reviews" && (
          <>
            {reviews.length === 0 ? (
              <p className="py-4 text-neutral-500">There are no reviews yet.</p>
            ) : (
              reviews.map((rev) => (
                <div key={rev._id} className="mb-4 border-b border-neutral-200 pb-4">
                  <p className="font-bold text-black">
                    {rev.customerName} <span className="text-xs font-normal text-neutral-500">({new Date(rev.createdAt).toLocaleDateString()})</span>
                  </p>
                  <div className="my-1 flex">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className={`h-4 w-4 ${s <= rev.rating ? "fill-black text-black" : "text-neutral-300"}`} />
                    ))}
                  </div>
                  <p>{rev.comment}</p>
                </div>
              ))
            )}

            <form onSubmit={handleReviewSubmit} className="mt-6 space-y-4">
              <h4 className="text-lg font-bold text-black">Write a review</h4>
              <input required aria-label="Your name" placeholder="Your name" value={reviewForm.name} onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })} className={field} />
              <select aria-label="Rating" value={reviewForm.rating} onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })} className={field}>
                <option value="5">5 Stars (Excellent)</option>
                <option value="4">4 Stars (Good)</option>
                <option value="3">3 Stars (Average)</option>
                <option value="2">2 Stars (Poor)</option>
                <option value="1">1 Star (Terrible)</option>
              </select>
              <textarea required rows={3} aria-label="Comment" placeholder="Share your thoughts..." value={reviewForm.comment} onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })} className={`${field} resize-none`} />
              <button type="submit" disabled={isSubmittingReview} className="h-12 cursor-pointer rounded-full bg-black px-8 font-semibold text-white hover:bg-neutral-800 disabled:opacity-60">
                {isSubmittingReview ? "Submitting..." : "Submit review"}
              </button>
            </form>
          </>
        )}

        {activeTab === "shipping" && (
          <>
            <h4 className="mb-3 text-base font-bold text-black">Shipping & delivery</h4>
            <p className="mb-4">We offer Cash on Delivery (COD) all across Pakistan. Orders are dispatched within 24-48 hours.</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Standard Delivery Time: 3 to 5 Working Days.</li>
              <li>Free Shipping on all orders.</li>
              <li>Delivery available nationwide.</li>
            </ul>
          </>
        )}
      </div>
    </div>
  );
}