import shopDataJson from "../../data/data.json";

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  originalPrice?: string;
  priceUnit?: string;
  badge?: string;
  image: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  specs: Spec[];
  turnaround: string;
  warranty: string;
  whatsappMessage: string;
}

export interface Offer {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  couponCode: string;
  discount: string;
  badge: string;
  whatsappCta: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  location: string;
  rating: number;
  service: string;
  date: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface ShopInfo {
  name: string;
  legalName: string;
  tagline: string;
  subTagline: string;
  description: string;
  phone: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  address: string;
  fullAddress?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  landmark: string;
  mapUrl: string;
  mapEmbedQuery: string;
  hours: {
    weekdays: string;
    sunday: string;
    lunchBreak: string;
  };
  rating: number;
  reviewCount: number;
  yearEstablished: string;
  yearsInService: string;
  repairsCompleted: string;
  social: {
    whatsapp: string;
    googleMaps: string;
    facebook: string;
    instagram: string;
  };
}

export interface ShopData {
  shop: ShopInfo;
  nav: { label: string; href: string }[];
  trustHighlights: { icon: string; title: string; desc: string }[];
  categories: string[];
  products: Product[];
  offers: Offer[];
  about: {
    title: string;
    subtitle: string;
    story: string;
    points: { title: string; description: string }[];
  };
  testimonials: Testimonial[];
  faq: FaqItem[];
}

export const shopData: ShopData = shopDataJson as ShopData;

/**
 * Creates a pre-filled WhatsApp click-to-chat URL
 */
export function buildWhatsAppUrl(phoneOrNumber: string, message: string): string {
  const cleanNumber = phoneOrNumber.replace(/[^0-9]/g, "");
  const encodedMsg = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedMsg}`;
}

/**
 * Creates an inquiry link for a specific product
 */
export function getProductWhatsAppUrl(product: Product): string {
  const defaultMsg = `Hello ${shopData.shop.name}, I am interested in: ${product.name} (${product.price}). Please share more details and availability.`;
  return buildWhatsAppUrl(shopData.shop.whatsappNumber, product.whatsappMessage || defaultMsg);
}

/**
 * Creates an inquiry link for an offer
 */
export function getOfferWhatsAppUrl(offer: Offer): string {
  const msg = `Hello ${shopData.shop.name}, I would like to claim the offer: "${offer.title}" (Code: ${offer.couponCode}).`;
  return buildWhatsAppUrl(shopData.shop.whatsappNumber, msg);
}

export default shopData;
