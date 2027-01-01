import { PolicyPage } from "@/components/layout/PageShell";

export default function TermsPage() {
  return (
    <PolicyPage title="Terms of Service" text="Please read our terms and conditions carefully before using our website or placing an order.">
      <h2>1. General Overview</h2>
      <p>By accessing or using the AH Collection website, you agree to be bound by these Terms of Service...</p>
      <h2>2. Products and Pricing</h2>
      <p>All prices are listed in Pakistani Rupees (PKR) and are subject to change without notice...</p>
      <h2>3. Orders and Payments</h2>
      <p>We currently offer <strong>Cash on Delivery (COD)</strong> across Pakistan...</p>
      <h2>4. Intellectual Property</h2>
      <p>All content on this website, including images, text, logos, and designs, is the property of AH Collection...</p>
      <h2>5. Changes to Terms</h2>
      <p>We reserve the right to update or modify these Terms of Service at any time without prior notice...</p>
    </PolicyPage>
  );
}