export type CategorySlug =
  | "fruits"
  | "vegetables"
  | "dairy-eggs"
  | "bakery"
  | "meat-fish"
  | "pantry";

/** Tint names map to the soft backgrounds defined in globals.css */
export type Tint = "beet" | "pista" | "mango" | "berry";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  tint: Tint;
}

export type Unit = "kg" | "dozen" | "litre" | "bunch" | "pack" | "piece";

export interface Product {
  id: string;
  name: string;
  category: CategorySlug;
  price: number; // PKR per unit
  unit: Unit;
  image: string; // path under /public
  rating: number; // 0 to 5
  inStock: boolean;
  organic: boolean;
  description: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}
