export const siteConfig = {
  name: "AH Collection",
  tagline: "Ladies Fashion Boutique",
  description:
    "Premium ladies wear. 2 piece and 3 piece suits, stitched and unstitched, embroidered collections from top brands.",
  email: "ha6132786@gmail.com",
  phoneDisplay: "0303 0149250",
  whatsappNumber: "923030149250",
  address: "Ghulam Muhammad Abad, Madina Chowk, Faisalabad",
  // Social links: fill these when the client shares them.
  // Empty means the icon will not be shown in the footer.
  social: {
    facebook: "",
    instagram: "",
  },
};

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}