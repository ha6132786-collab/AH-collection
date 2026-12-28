export type NavChild = { label: string; href: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop Now", href: "/shop" },
  {
    label: "2 Piece Suits",
    href: "/collections/2-piece",
    children: [
      { label: "2pc Unstitched Lawn", href: "/collections/2pc-unstitched-lawn" },
      { label: "2pc Unstitched Linen", href: "/collections/2pc-unstitched-linen" },
      { label: "2pc Unstitched Khaddar", href: "/collections/2pc-unstitched-khaddar" },
      { label: "2pc Unstitched Dhank", href: "/collections/2pc-unstitched-dhank" },
      { label: "2pc Embroidered Stitched", href: "/collections/2pc-embroidered-stitched" },
      { label: "2pc Embroidered Unstitched", href: "/collections/2pc-embroidered-unstitched" },
    ],
  },
  {
    label: "3 Piece Suits",
    href: "/collections/3-piece",
    children: [
      { label: "3pc Unstitched Lawn", href: "/collections/3pc-unstitched-lawn" },
      { label: "3pc Unstitched Linen", href: "/collections/3pc-unstitched-linen" },
      { label: "3pc Unstitched Khaddar", href: "/collections/3pc-unstitched-khaddar" },
      { label: "3pc Unstitched Dhank", href: "/collections/3pc-unstitched-dhank" },
      { label: "3pc Embroidered Stitched", href: "/collections/3pc-embroidered-stitched" },
      { label: "3pc Embroidered Unstitched", href: "/collections/3pc-embroidered-unstitched" },
    ],
  },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export const brands = [
  { name: "Alkaram", slug: "alkaram" },
  { name: "Khaadi", slug: "khaadi" },
  { name: "Sapphire", slug: "sapphire" },
  { name: "Bin Saeed", slug: "bin-saeed" },
];

export const brandLinks: NavChild[] = brands.map((brand) => ({
  label: brand.name,
  href: `/brands/${brand.slug}`,
}));