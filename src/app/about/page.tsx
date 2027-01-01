"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { PageHero } from "@/components/layout/PageShell";

interface Review {
  _id: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: string;
  productName?: string;
  productSlug?: string;
}

const values = [
  ["Uncompromised Quality", "We handpick every piece to ensure the fabric, stitching, and embroidery meet our premium standards."],
  ["Customer First Approach", "Your satisfaction is our priority. Our support team is always available on WhatsApp to assist you."],
  ["Secure & Reliable", "With Cash on Delivery nationwide, you shop with complete peace of mind. Pay only when you receive."],
];

const goals = [
  ["Our Mission", "To empower women across Pakistan by providing them with access to premium, stylish, and comfortable clothing without the hassle of visiting physical stores. We aim to make high-end fashion affordable and accessible to everyone through our seamless online platform."],
  ["Our Vision", "To become Pakistan’s most trusted and beloved online boutique for ladies fashion. We envision a future where every wardrobe features an AH Collection piece, known for its unmatched quality, elegant designs, and exceptional customer service."],
];

export default function AboutPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isReviewsLoading, setIsReviewsLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch("/api/reviews?limit=5");
        const data = await res.json();
        if (data.success) setReviews(data.data || []);
      } catch (error) {
        console.error("Failed to fetch reviews", error);
      } finally {
        setIsReviewsLoading(false);
      }
    };
    fetchReviews();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <PageHero title="About AH Collection" text="Discover the story behind AH Collection. We are dedicated to bringing you the finest premium fabrics and elegant designs, straight from the heart of Faisalabad." />

      <section className="container-page grid items-center gap-10 py-16 md:grid-cols-2">
        <div className="relative h-[400px] md:h-[560px]">
          <Image src="https://images.unsplash.com/photo-1605763240000-7e93b172d754?q=80&w=800&auto=format&fit=crop" alt="AH Collection Premium Fabrics" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" />
        </div>
        <div className="space-y-5 leading-relaxed text-neutral-600">
          <h2 className="font-serif text-3xl font-extrabold text-black md:text-4xl">Elevating Your Everyday Style</h2>
          <p>Welcome to <strong>AH Collection</strong>, your ultimate destination for premium ladies wear in Pakistan. Based in the heart of Faisalabad, we began our journey with a simple vision: to provide high-quality, elegant, and comfortable clothing that makes every woman feel confident.</p>
          <p>Whether you are looking for breathable unstitched lawn for summer, warm khaddar for winter, or intricately embroidered chiffon suits for a wedding, we source only the best fabrics from top brands to ensure you get the best value for your money.</p>
          <ul className="list-disc space-y-2 pl-5 font-medium text-black">
            <li>Authentic & Top-Quality Fabrics</li>
            <li>Unique & Elegant Designs</li>
            <li>Nationwide Cash on Delivery</li>
          </ul>
        </div>
      </section>

      <section className="bg-neutral-100 py-16">
        <div className="container-page grid gap-10 md:grid-cols-2">
          {goals.map(([title, text]) => (
            <div key={title}>
              <h2 className="mb-3 font-serif text-2xl font-extrabold">{title}</h2>
              <p className="leading-relaxed text-neutral-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-16">
        <h2 className="mb-8 font-serif text-3xl font-extrabold">Why Choose AH Collection?</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {values.map(([title, text]) => (
            <div key={title} className="border-t-2 border-black pt-4">
              <h3 className="mb-2 font-serif text-xl font-bold">{title}</h3>
              <p className="text-sm leading-relaxed text-neutral-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page border-t border-neutral-200 py-16">
        <h2 className="mb-8 font-serif text-3xl font-extrabold">What Our Customers Say</h2>
        {isReviewsLoading ? (
          <div className="grid gap-6 md:grid-cols-3" aria-label="Loading reviews">
            {[1, 2, 3].map((i) => <div key={i} className="h-48 animate-pulse bg-neutral-100" />)}
          </div>
        ) : reviews.length === 0 ? (
          <p className="text-neutral-500">Be the first to review a product!</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <div key={review._id} className="flex flex-col border border-neutral-200 p-6">
                <div className="mb-4 flex" aria-label={`${review.rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className={`h-4 w-4 ${s <= review.rating ? "fill-black text-black" : "text-neutral-300"}`} />
                  ))}
                </div>
                <p className="mb-4 flex-1 text-sm leading-relaxed">“{review.comment}”</p>
                {review.productName && (review.productSlug
                  ? <Link href={`/products/${review.productSlug}`} className="mb-4 text-xs underline">{review.productName}</Link>
                  : <span className="mb-4 text-xs">{review.productName}</span>)}
                <p className="text-sm font-bold">{review.customerName}</p>
                <p className="text-xs text-neutral-500">{new Date(review.createdAt).toLocaleDateString("en-PK", { year: "numeric", month: "short", day: "numeric" })}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}