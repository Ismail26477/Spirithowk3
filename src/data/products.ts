import p1 from "@/assets/product-1.png";
import p2 from "@/assets/product-2.png";
import p3 from "@/assets/product-3.png";
import p4 from "@/assets/product-4.png";
import p5 from "@/assets/product-5.png";
import p6 from "@/assets/product-6.png";
import p7 from "@/assets/product-7.png";
import p8 from "@/assets/product-8.png";
import p9 from "@/assets/product-9.png";
import p10 from "@/assets/product-10.png";

const images = [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10];

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  category: string;
  categoryId: string;
  image: string;
  sizes: string[];
  colors: string[];
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isTrending?: boolean;
  isFlashSale?: boolean;
  description: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
}

export const categories: Category[] = [
  { id: "casual", name: "Casual", icon: "👕", image: images[0] },
  { id: "formal", name: "Formal", icon: "🤵", image: images[1] },
  { id: "ethnic", name: "Ethnic", icon: "🪔", image: images[4] },
  { id: "accessories", name: "Accessories", icon: "⌚", image: images[8] },
];

const casualProducts: Product[] = [
  { id: "c1", name: "Shadow Drift Tee", price: 899, originalPrice: 1499, category: "Casual", categoryId: "casual", image: images[0], sizes: ["S","M","L","XL"], colors: ["Black","White","Navy"], rating: 4.5, reviewCount: 42, isNew: true, description: "Premium cotton crew neck tee with a relaxed fit." },
  { id: "c2", name: "Urban Edge Hoodie", price: 1899, originalPrice: 2999, category: "Casual", categoryId: "casual", image: images[2], sizes: ["M","L","XL","XXL"], colors: ["Charcoal","Olive","Burgundy"], rating: 4.7, reviewCount: 38, isTrending: true, description: "Heavyweight fleece hoodie with kangaroo pocket." },
  { id: "c3", name: "Midnight Runner Joggers", price: 1299, originalPrice: 1999, category: "Casual", categoryId: "casual", image: images[3], sizes: ["S","M","L","XL"], colors: ["Black","Gray","Navy"], rating: 4.3, reviewCount: 55, description: "Tapered joggers with zippered pockets." },
  { id: "c4", name: "Coastal Breeze Polo", price: 1099, originalPrice: 1799, category: "Casual", categoryId: "casual", image: images[5], sizes: ["S","M","L","XL"], colors: ["White","Sky Blue","Mint"], rating: 4.6, reviewCount: 29, isFlashSale: true, description: "Breathable pique polo with contrast collar." },
  { id: "c5", name: "Nomad Cargo Shorts", price: 999, originalPrice: 1599, category: "Casual", categoryId: "casual", image: images[6], sizes: ["M","L","XL"], colors: ["Khaki","Olive","Black"], rating: 4.2, reviewCount: 33, description: "Utility cargo shorts with reinforced seams." },
  { id: "c6", name: "Streetwise Bomber Jacket", price: 2499, originalPrice: 3999, category: "Casual", categoryId: "casual", image: images[7], sizes: ["M","L","XL","XXL"], colors: ["Black","Olive","Navy"], rating: 4.8, reviewCount: 67, isTrending: true, description: "Lightweight bomber with ribbed cuffs and hem." },
  { id: "c7", name: "Rebel Distressed Denim", price: 1799, originalPrice: 2999, category: "Casual", categoryId: "casual", image: images[9], sizes: ["30","32","34","36"], colors: ["Light Wash","Dark Wash"], rating: 4.4, reviewCount: 44, isNew: true, description: "Slim-fit distressed denim with stretch." },
  { id: "c8", name: "Skyline Graphic Tee", price: 799, originalPrice: 1299, category: "Casual", categoryId: "casual", image: images[1], sizes: ["S","M","L","XL"], colors: ["Black","White"], rating: 4.1, reviewCount: 21, description: "Artist collab graphic print tee." },
  { id: "c9", name: "Thunder Track Pants", price: 1399, originalPrice: 2199, category: "Casual", categoryId: "casual", image: images[4], sizes: ["M","L","XL"], colors: ["Black","Navy"], rating: 4.5, reviewCount: 36, isFlashSale: true, description: "Performance track pants with side stripes." },
  { id: "c10", name: "Phantom Henley", price: 999, originalPrice: 1699, category: "Casual", categoryId: "casual", image: images[8], sizes: ["S","M","L","XL"], colors: ["Charcoal","Wine","Forest"], rating: 4.3, reviewCount: 27, description: "Full-sleeve henley with button placket." },
];

const formalProducts: Product[] = [
  { id: "f1", name: "Monarch Three-Piece Suit", price: 8999, originalPrice: 14999, category: "Formal", categoryId: "formal", image: images[1], sizes: ["38","40","42","44"], colors: ["Black","Navy","Charcoal"], rating: 4.9, reviewCount: 78, isTrending: true, description: "Italian-cut three-piece suit with satin lapels." },
  { id: "f2", name: "Executive Slim Blazer", price: 4999, originalPrice: 7999, category: "Formal", categoryId: "formal", image: images[3], sizes: ["38","40","42","44"], colors: ["Navy","Black","Gray"], rating: 4.7, reviewCount: 52, isNew: true, description: "Single-breasted slim blazer with notch lapel." },
  { id: "f3", name: "Prestige Dress Shirt", price: 1899, originalPrice: 2999, category: "Formal", categoryId: "formal", image: images[5], sizes: ["S","M","L","XL"], colors: ["White","Sky Blue","Pink"], rating: 4.5, reviewCount: 63, description: "Egyptian cotton dress shirt with French cuffs." },
  { id: "f4", name: "Sterling Formal Trousers", price: 2499, originalPrice: 3999, category: "Formal", categoryId: "formal", image: images[7], sizes: ["30","32","34","36"], colors: ["Black","Navy","Gray"], rating: 4.6, reviewCount: 41, description: "Flat-front formal trousers with crease." },
  { id: "f5", name: "Velvet Tuxedo Jacket", price: 6999, originalPrice: 11999, category: "Formal", categoryId: "formal", image: images[9], sizes: ["38","40","42"], colors: ["Midnight Blue","Black"], rating: 4.8, reviewCount: 35, isFlashSale: true, description: "Velvet tuxedo jacket with peak lapels." },
  { id: "f6", name: "Ambassador Waistcoat", price: 2999, originalPrice: 4999, category: "Formal", categoryId: "formal", image: images[0], sizes: ["38","40","42","44"], colors: ["Gray","Navy","Burgundy"], rating: 4.4, reviewCount: 28, description: "Classic V-neck waistcoat with adjustable back." },
  { id: "f7", name: "Dynasty Double-Breasted Suit", price: 9999, originalPrice: 15999, category: "Formal", categoryId: "formal", image: images[2], sizes: ["40","42","44"], colors: ["Charcoal","Navy"], rating: 4.9, reviewCount: 19, isTrending: true, description: "Double-breasted peak lapel suit." },
  { id: "f8", name: "Sovereign Overcoat", price: 5999, originalPrice: 9999, category: "Formal", categoryId: "formal", image: images[4], sizes: ["M","L","XL"], colors: ["Camel","Black","Gray"], rating: 4.7, reviewCount: 31, isNew: true, description: "Wool-blend overcoat with notch collar." },
  { id: "f9", name: "Elite French-Cuff Shirt", price: 2199, originalPrice: 3499, category: "Formal", categoryId: "formal", image: images[6], sizes: ["S","M","L","XL"], colors: ["White","Lavender"], rating: 4.3, reviewCount: 22, description: "Herringbone texture French-cuff shirt." },
  { id: "f10", name: "Regal Bow Tie Set", price: 999, originalPrice: 1799, category: "Formal", categoryId: "formal", image: images[8], sizes: ["One Size"], colors: ["Black","Burgundy","Navy"], rating: 4.5, reviewCount: 47, isFlashSale: true, description: "Silk bow tie with matching pocket square." },
];

const ethnicProducts: Product[] = [
  { id: "e1", name: "Royal Sherwani", price: 12999, originalPrice: 19999, category: "Ethnic", categoryId: "ethnic", image: images[4], sizes: ["38","40","42","44"], colors: ["Gold","Maroon","Ivory"], rating: 4.9, reviewCount: 89, isTrending: true, description: "Hand-embroidered sherwani with zardozi work." },
  { id: "e2", name: "Heritage Kurta Set", price: 3499, originalPrice: 5499, category: "Ethnic", categoryId: "ethnic", image: images[6], sizes: ["S","M","L","XL"], colors: ["White","Cream","Sky Blue"], rating: 4.6, reviewCount: 54, isNew: true, description: "Cotton-silk kurta with matching churidar." },
  { id: "e3", name: "Nawab Nehru Jacket", price: 2999, originalPrice: 4999, category: "Ethnic", categoryId: "ethnic", image: images[8], sizes: ["38","40","42","44"], colors: ["Black","Navy","Maroon"], rating: 4.7, reviewCount: 43, description: "Structured Nehru jacket with mandarin collar." },
  { id: "e4", name: "Emperor Achkan", price: 8999, originalPrice: 13999, category: "Ethnic", categoryId: "ethnic", image: images[0], sizes: ["38","40","42"], colors: ["Ivory","Gold","Black"], rating: 4.8, reviewCount: 37, isFlashSale: true, description: "Floor-length achkan with pearl buttons." },
  { id: "e5", name: "Maharaja Jodhpuri Suit", price: 7999, originalPrice: 12999, category: "Ethnic", categoryId: "ethnic", image: images[2], sizes: ["38","40","42","44"], colors: ["Beige","Black","Maroon"], rating: 4.9, reviewCount: 62, isTrending: true, description: "Bandhgala jodhpuri suit with trouser." },
  { id: "e6", name: "Silk Pathani Suit", price: 3999, originalPrice: 6499, category: "Ethnic", categoryId: "ethnic", image: images[1], sizes: ["M","L","XL","XXL"], colors: ["White","Black","Olive"], rating: 4.5, reviewCount: 38, description: "Pure silk pathani suit with side pockets." },
  { id: "e7", name: "Festive Dhoti Kurta", price: 2499, originalPrice: 3999, category: "Ethnic", categoryId: "ethnic", image: images[3], sizes: ["S","M","L","XL"], colors: ["White & Gold","Cream & Maroon"], rating: 4.4, reviewCount: 29, isNew: true, description: "Ready-to-wear dhoti with matching kurta." },
  { id: "e8", name: "Lucknowi Chikan Kurta", price: 2999, originalPrice: 4499, category: "Ethnic", categoryId: "ethnic", image: images[5], sizes: ["S","M","L","XL"], colors: ["White","Pastel Blue","Peach"], rating: 4.6, reviewCount: 51, description: "Handcrafted Lucknowi chikankari kurta." },
  { id: "e9", name: "Banarasi Brocade Sherwani", price: 15999, originalPrice: 24999, category: "Ethnic", categoryId: "ethnic", image: images[7], sizes: ["38","40","42"], colors: ["Gold","Red","Navy"], rating: 5.0, reviewCount: 23, description: "Pure Banarasi brocade wedding sherwani." },
  { id: "e10", name: "Indo-Western Fusion Jacket", price: 4499, originalPrice: 6999, category: "Ethnic", categoryId: "ethnic", image: images[9], sizes: ["38","40","42","44"], colors: ["Black","Wine","Teal"], rating: 4.7, reviewCount: 34, isFlashSale: true, description: "Modern indo-western jacket with asymmetric hem." },
];

const accessoryProducts: Product[] = [
  { id: "a1", name: "Titan Chronograph Watch", price: 4999, originalPrice: 7999, category: "Accessories", categoryId: "accessories", image: images[8], sizes: ["One Size"], colors: ["Silver","Gold","Black"], rating: 4.8, reviewCount: 92, isTrending: true, description: "Stainless steel chronograph with leather strap." },
  { id: "a2", name: "Handcrafted Leather Belt", price: 1299, originalPrice: 2199, category: "Accessories", categoryId: "accessories", image: images[9], sizes: ["30-34","34-38","38-42"], colors: ["Brown","Black","Tan"], rating: 4.5, reviewCount: 56, description: "Full-grain leather belt with brass buckle." },
  { id: "a3", name: "Aviator Sunglasses", price: 1999, originalPrice: 3499, category: "Accessories", categoryId: "accessories", image: images[0], sizes: ["One Size"], colors: ["Gold/Green","Silver/Blue","Black/Gray"], rating: 4.6, reviewCount: 73, isNew: true, description: "Polarized aviator sunglasses with UV400 protection." },
  { id: "a4", name: "Premium Leather Wallet", price: 1499, originalPrice: 2499, category: "Accessories", categoryId: "accessories", image: images[2], sizes: ["One Size"], colors: ["Brown","Black","Navy"], rating: 4.4, reviewCount: 65, description: "Bi-fold wallet with RFID protection." },
  { id: "a5", name: "Silk Pocket Square Set", price: 799, originalPrice: 1499, category: "Accessories", categoryId: "accessories", image: images[4], sizes: ["One Size"], colors: ["Assorted"], rating: 4.3, reviewCount: 31, isFlashSale: true, description: "Set of 3 pure silk pocket squares." },
  { id: "a6", name: "Cufflink Collection Box", price: 2499, originalPrice: 3999, category: "Accessories", categoryId: "accessories", image: images[6], sizes: ["One Size"], colors: ["Silver","Gold","Rose Gold"], rating: 4.7, reviewCount: 28, description: "Set of 4 premium cufflinks in gift box." },
  { id: "a7", name: "Italian Leather Shoes", price: 5999, originalPrice: 9999, category: "Accessories", categoryId: "accessories", image: images[1], sizes: ["7","8","9","10","11"], colors: ["Brown","Black","Tan"], rating: 4.9, reviewCount: 47, isTrending: true, description: "Handmade Italian leather Oxford shoes." },
  { id: "a8", name: "Silk Necktie Collection", price: 999, originalPrice: 1799, category: "Accessories", categoryId: "accessories", image: images[3], sizes: ["One Size"], colors: ["Navy Stripe","Burgundy","Gray Check"], rating: 4.5, reviewCount: 39, isNew: true, description: "Pure silk neckties with micro patterns." },
  { id: "a9", name: "Leather Messenger Bag", price: 3499, originalPrice: 5999, category: "Accessories", categoryId: "accessories", image: images[5], sizes: ["One Size"], colors: ["Brown","Black"], rating: 4.6, reviewCount: 42, description: "Full-grain leather messenger with laptop sleeve." },
  { id: "a10", name: "Perfume Gift Set", price: 2999, originalPrice: 4999, category: "Accessories", categoryId: "accessories", image: images[7], sizes: ["One Size"], colors: ["Classic","Sport","Night"], rating: 4.8, reviewCount: 58, isFlashSale: true, description: "Trio of premium eau de parfum miniatures." },
];

export const allProducts: Product[] = [
  ...casualProducts,
  ...formalProducts,
  ...ethnicProducts,
  ...accessoryProducts,
];

export const getProductsByCategory = (categoryId: string) =>
  allProducts.filter((p) => p.categoryId === categoryId);

export const getProductById = (id: string) =>
  allProducts.find((p) => p.id === id);

export const getFlashSaleProducts = () =>
  allProducts.filter((p) => p.isFlashSale);

export const getNewProducts = () =>
  allProducts.filter((p) => p.isNew);

export const getTrendingProducts = () =>
  allProducts.filter((p) => p.isTrending);

export const getFeaturedProducts = () =>
  allProducts.slice(0, 8);

export const searchProducts = (query: string, categoryId?: string) => {
  let results = allProducts;
  if (categoryId) results = results.filter((p) => p.categoryId === categoryId);
  if (query) {
    const q = query.toLowerCase();
    results = results.filter(
      (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );
  }
  return results;
};
