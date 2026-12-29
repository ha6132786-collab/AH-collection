"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Heart, Minus, Plus, Share2, Star, Loader2 } from "lucide-react";
import { formatPrice, calculateDiscount } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { whatsappLink } from "@/lib/config";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types/product";

interface Review {
  _id: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [mainImage, setMainImage] = useState("/placeholder.jpg");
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
            slug: data.data.slug || slug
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
      <div className="flex h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 text-maroon animate-spin" />
          <p className="text-maroon font-medium">Loading Product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-serif text-maroon">{error || "Product Not Found"}</h1>
        <Link href="/shop" className="bg-maroon text-white px-6 py-2 rounded-md text-sm font-semibold hover:bg-maroon-dark transition-colors">
          Back to Shop
        </Link>
      </div>
    );
  }

  const discount = calculateDiscount(product.price, product.compareAtPrice);
  const isOutOfStock = product.inStock === false;

  return (
    <div className="bg-cream min-h-screen py-8">
      <div className="mx-auto w-[95%] max-w-[1600px]">
        
        {/* Breadcrumb */}
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-ink/60">
          <Link href="/" className="hover:text-maroon">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href={`/shop?category=${product.category}`} className="hover:text-maroon">
            {product.category}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-maroon font-medium truncate max-w-[200px]">{product.name}</span>
        </nav>

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 mb-12">
          
          {/* Left: Image Gallery */}
          <div className="md:col-span-7 flex flex-col-reverse md:flex-row gap-4">
            {product.images && product.images.length > 1 && (
              <div className="flex md:flex-col gap-3 shrink-0 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
                {product.images.map((img: string, idx: number) => (
                  <div 
                    key={idx} 
                    onClick={() => setMainImage(img)}
                    className={`relative h-20 w-16 md:h-24 md:w-20 overflow-hidden rounded-md border cursor-pointer transition-colors shrink-0 ${mainImage === img ? 'border-maroon' : 'border-cream-dark hover:border-maroon'}`}
                  >
                    <Image src={img} alt={`${product.name} ${idx + 1}`} fill className="object-cover" />
                  </div>
                ))}
              </div>
            )}
            
            <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[600px] overflow-hidden rounded-lg bg-white border border-cream-dark">
              <Image
                src={mainImage}
                alt={product.name}
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 55vw"
              />
              {discount && (
                <span className="absolute left-4 top-4 rounded-full bg-maroon px-3 py-1 text-sm font-semibold text-white z-20">
                  -{discount}% OFF
                </span>
              )}
              {isOutOfStock && (
                <span className="absolute right-4 top-4 bg-white/90 backdrop-blur-sm text-maroon px-3 py-1.5 rounded-full font-bold uppercase tracking-wider text-xs shadow-md z-20">
                  Out of Stock
                </span>
              )}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="md:col-span-5 flex flex-col">
            {/* Title: Poppins Font + Maroon Color + Bold */}
            <h1 className="font-sans text-3xl sm:text-4xl font-bold text-maroon mb-2">{product.name}</h1>
            
            <div className="flex items-center gap-3 mb-4">
              {product.compareAtPrice && (
                <span className="text-lg text-ink/50 line-through">{formatPrice(product.compareAtPrice)}</span>
              )}
              <span className="text-2xl font-bold text-maroon">{formatPrice(product.price)}</span>
            </div>

            <p className="text-sm text-ink/80 mb-6 leading-relaxed">{product.description}</p>

            <ul className="text-sm text-ink/80 space-y-3 mb-6 list-disc pl-4 font-medium">
              <li><span className="font-bold text-ink">Fabric:</span> {product.fabric || "N/A"}</li>
              <li><span className="font-bold text-ink">Work:</span> {product.work || "N/A"}</li>
              <li><span className="font-bold text-ink">Type:</span> {product.category}</li>
              <li><span className="font-bold text-ink">Occasion:</span> Festive, Wedding & Formal Wear</li>
            </ul>

            {/* Out of Stock / Add to Cart */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-6">
              {isOutOfStock ? (
                <div className="w-full bg-gray-200 text-gray-600 py-3 rounded-md text-center font-bold uppercase tracking-wider">
                  Out of Stock
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between border border-ink/20 rounded-md bg-white w-full sm:w-auto">
                    <button onClick={() => setQuantity(q => q > 1 ? q - 1 : 1)} className="px-4 py-3 text-ink/60 hover:text-maroon cursor-pointer"><Minus className="h-4 w-4" /></button>
                    <span className="px-4 text-sm font-medium">{quantity}</span>
                    <button onClick={() => setQuantity(q => q + 1)} className="px-4 py-3 text-ink/60 hover:text-maroon cursor-pointer"><Plus className="h-4 w-4" /></button>
                  </div>
                  
                  <button 
                    type="button"
                    onClick={() => addToCart(product, quantity)}
                    className="w-full sm:w-auto rounded-md bg-maroon px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-maroon-dark cursor-pointer text-center"
                  >
                    Add to Cart
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
              <a
                href={whatsappLink(`I want to order: ${product.name} for ${formatPrice(product.price)}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-md border border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer w-full sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4" /> Order on WhatsApp
              </a>

              <button type="button" className="flex items-center justify-center gap-2 text-sm font-semibold text-ink/70 hover:text-maroon transition-colors cursor-pointer">
                <Heart className="h-4 w-4" /> Add to wishlist
              </button>
            </div>

            <div className="text-xs text-ink/60 border-t border-cream-dark pt-4 space-y-2">
              <p><span className="font-semibold text-ink">Category:</span> {product.category}</p>
              <div className="flex items-center gap-3">
                <span className="font-semibold text-ink">Share:</span>
                <button className="hover:text-maroon cursor-pointer"><Share2 className="h-4 w-4" /></button>
                <span className="text-sm font-bold cursor-pointer hover:text-maroon">f</span>
                <span className="text-sm font-bold cursor-pointer hover:text-maroon">t</span>
                <span className="text-sm font-bold cursor-pointer hover:text-maroon">in</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg border border-cream-dark overflow-hidden mb-12">
          <div className="flex overflow-x-auto border-b border-cream-dark hide-scrollbar">
            <button onClick={() => setActiveTab("description")} className={`shrink-0 px-4 sm:px-6 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider cursor-pointer transition-colors border-b-2 ${activeTab === "description" ? "text-maroon border-maroon bg-cream/30" : "text-ink/50 hover:text-maroon border-transparent"}`}>Description</button>
            <button onClick={() => setActiveTab("reviews")} className={`shrink-0 px-4 sm:px-6 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider cursor-pointer transition-colors border-b-2 ${activeTab === "reviews" ? "text-maroon border-maroon bg-cream/30" : "text-ink/50 hover:text-maroon border-transparent"}`}>Reviews ({reviews.length})</button>
            <button onClick={() => setActiveTab("shipping")} className={`shrink-0 px-4 sm:px-6 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider cursor-pointer transition-colors border-b-2 ${activeTab === "shipping" ? "text-maroon border-maroon bg-cream/30" : "text-ink/50 hover:text-maroon border-transparent"}`}>Shipping</button>
          </div>

          <div className="p-4 sm:p-6 md:p-8 text-sm text-ink/80 leading-relaxed">
            {activeTab === "description" && (
              <div>
                <p className="mb-6 whitespace-pre-line">{product.longDescription || product.description}</p>
                <h4 className="font-bold text-ink text-base mb-3">What's Included in the Box:</h4>
                <ul className="list-disc pl-5 space-y-2 mb-6">
                  <li>1 x Unstitched Shirt Piece</li>
                  <li>1 x Unstitched Trouser Piece</li>
                  <li>Care Instructions Included</li>
                </ul>
              </div>
            )}
            
            {activeTab === "reviews" && (
              <div>
                <div className="space-y-6 mb-8">
                  {reviews.length === 0 ? (
                    <p className="text-center text-ink/60 py-6">There are no reviews yet.</p>
                  ) : (
                    reviews.map((rev) => (
                      <div key={rev._id} className="border-b border-cream-dark pb-4 last:border-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-ink">{rev.customerName}</span>
                          <span className="text-xs text-ink/50">({new Date(rev.createdAt).toLocaleDateString()})</span>
                        </div>
                        <div className="flex text-gold mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-4 w-4 ${i < rev.rating ? 'fill-current' : 'text-gray-300'}`} />
                          ))}
                        </div>
                        <p className="text-ink/70">{rev.comment}</p>
                      </div>
                    ))
                  )}
                </div>

                <div className="bg-cream/50 p-4 sm:p-6 rounded-lg border border-cream-dark mt-6">
                  <h4 className="font-bold text-maroon text-lg mb-4">Write a Review</h4>
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-ink mb-1">Your Name</label>
                        <input required type="text" value={reviewForm.name} onChange={(e) => setReviewForm({...reviewForm, name: e.target.value})} className="w-full border border-cream-dark rounded-md px-4 py-2 focus:ring-2 focus:ring-maroon outline-none" placeholder="Your Name" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-ink mb-1">Rating</label>
                        <select value={reviewForm.rating} onChange={(e) => setReviewForm({...reviewForm, rating: Number(e.target.value)})} className="w-full border border-cream-dark rounded-md px-4 py-2 focus:ring-2 focus:ring-maroon outline-none">
                          <option value="5">5 Stars (Excellent)</option>
                          <option value="4">4 Stars (Good)</option>
                          <option value="3">3 Stars (Average)</option>
                          <option value="2">2 Stars (Poor)</option>
                          <option value="1">1 Star (Terrible)</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-ink mb-1">Comment</label>
                      <textarea required value={reviewForm.comment} onChange={(e) => setReviewForm({...reviewForm, comment: e.target.value})} rows={3} className="w-full border border-cream-dark rounded-md px-4 py-2 focus:ring-2 focus:ring-maroon outline-none resize-none" placeholder="Share your thoughts..."></textarea>
                    </div>
                    <button type="submit" disabled={isSubmittingReview} className="bg-maroon text-white px-6 py-2 rounded-md font-semibold hover:bg-maroon-dark transition-colors cursor-pointer disabled:opacity-70">
                      {isSubmittingReview ? "Submitting..." : "Submit Review"}
                    </button>
                  </form>
                </div>
              </div>
            )}
            
            {activeTab === "shipping" && (
              <div>
                <h4 className="font-bold text-ink text-base mb-3">Shipping & Delivery</h4>
                <p className="mb-4">We offer Cash on Delivery (COD) all across Pakistan. Orders are dispatched within 24-48 hours.</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Standard Delivery Time: 3 to 5 Working Days.</li>
                  <li>Free Shipping on all orders.</li>
                  <li>Delivery available nationwide.</li>
                </ul>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}