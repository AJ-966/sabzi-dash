import type { Product } from "@/types";

export const products: Product[] = [
  {
    id: "kashmiri-apples",
    name: "Kashmiri Apples",
    category: "fruits",
    price: 320,
    unit: "kg",
    image: "/products/kashmiri-apples.svg",
    rating: 4.8,
    inStock: true,
    organic: false,
    description:
      "Crisp, juicy red apples from the valleys of Kashmir. Sweet with a gentle tang.",
  },
  {
    id: "sindhri-mangoes",
    name: "Sindhri Mangoes",
    category: "fruits",
    price: 480,
    unit: "kg",
    image: "/products/sindhri-mangoes.svg",
    rating: 4.9,
    inStock: true,
    organic: false,
    description:
      "Golden, fibre-free Sindhri mangoes, ripened naturally and packed with sweetness.",
  },
  {
    id: "bananas",
    name: "Bananas",
    category: "fruits",
    price: 160,
    unit: "dozen",
    image: "/products/bananas.svg",
    rating: 4.5,
    inStock: true,
    organic: false,
    description:
      "Ripe, creamy bananas. A quick breakfast, shake or snack.",
  },
  {
    id: "kinnow-oranges",
    name: "Kinnow Oranges",
    category: "fruits",
    price: 240,
    unit: "dozen",
    image: "/products/kinnow-oranges.svg",
    rating: 4.6,
    inStock: true,
    organic: false,
    description:
      "Tangy-sweet kinnow from Sargodha, easy to peel and full of juice.",
  },
  {
    id: "pomegranates",
    name: "Pomegranates",
    category: "fruits",
    price: 450,
    unit: "kg",
    image: "/products/pomegranates.svg",
    rating: 4.7,
    inStock: false,
    organic: false,
    description:
      "Ruby-red pomegranates with sweet, juicy seeds. Great for chaat and juice.",
  },
  {
    id: "fresh-palak",
    name: "Fresh Palak",
    category: "vegetables",
    price: 90,
    unit: "bunch",
    image: "/products/fresh-palak.svg",
    rating: 4.6,
    inStock: true,
    organic: true,
    description:
      "Tender spinach leaves, washed and ready for saag, parathas or soups.",
  },
  {
    id: "tomatoes",
    name: "Tomatoes",
    category: "vegetables",
    price: 140,
    unit: "kg",
    image: "/products/tomatoes.svg",
    rating: 4.4,
    inStock: true,
    organic: false,
    description:
      "Firm red tomatoes for salans, salads and chutneys.",
  },
  {
    id: "onions",
    name: "Onions",
    category: "vegetables",
    price: 120,
    unit: "kg",
    image: "/products/onions.svg",
    rating: 4.3,
    inStock: true,
    organic: false,
    description:
      "Everyday onions with a strong flavour, the base of every good curry.",
  },
  {
    id: "potatoes",
    name: "Potatoes",
    category: "vegetables",
    price: 90,
    unit: "kg",
    image: "/products/potatoes.svg",
    rating: 4.4,
    inStock: true,
    organic: false,
    description:
      "Versatile potatoes for aloo curry, fries, samosas and more.",
  },
  {
    id: "okra",
    name: "Okra (Bhindi)",
    category: "vegetables",
    price: 260,
    unit: "kg",
    image: "/products/okra.svg",
    rating: 4.5,
    inStock: true,
    organic: true,
    description:
      "Young, tender bhindi pods, perfect for stir-fries and masala.",
  },
  {
    id: "fresh-milk",
    name: "Fresh Milk",
    category: "dairy-eggs",
    price: 330,
    unit: "litre",
    image: "/products/fresh-milk.svg",
    rating: 4.8,
    inStock: true,
    organic: false,
    description:
      "Full-cream farm milk, chilled and delivered the same morning.",
  },
  {
    id: "farm-eggs",
    name: "Farm Eggs",
    category: "dairy-eggs",
    price: 420,
    unit: "dozen",
    image: "/products/farm-eggs.svg",
    rating: 4.7,
    inStock: true,
    organic: true,
    description:
      "Free-range farm eggs with deep golden yolks.",
  },
  {
    id: "plain-yogurt",
    name: "Plain Yogurt",
    category: "dairy-eggs",
    price: 280,
    unit: "kg",
    image: "/products/plain-yogurt.svg",
    rating: 4.6,
    inStock: true,
    organic: false,
    description:
      "Thick, creamy dahi set fresh every day. No additives.",
  },
  {
    id: "desi-butter",
    name: "Desi Butter",
    category: "dairy-eggs",
    price: 650,
    unit: "pack",
    image: "/products/desi-butter.svg",
    rating: 4.7,
    inStock: true,
    organic: false,
    description:
      "Rich, golden butter churned the traditional way. Pack of 250 g.",
  },
  {
    id: "sandwich-bread",
    name: "Sandwich Bread",
    category: "bakery",
    price: 180,
    unit: "pack",
    image: "/products/sandwich-bread.svg",
    rating: 4.3,
    inStock: true,
    organic: false,
    description:
      "Soft sliced loaf baked this morning, ideal for toast and sandwiches.",
  },
  {
    id: "fresh-naan",
    name: "Fresh Naan",
    category: "bakery",
    price: 100,
    unit: "pack",
    image: "/products/fresh-naan.svg",
    rating: 4.5,
    inStock: true,
    organic: false,
    description:
      "Pack of 4 freshly baked naans, soft with crisp edges.",
  },
  {
    id: "cake-rusk",
    name: "Cake Rusk",
    category: "bakery",
    price: 220,
    unit: "pack",
    image: "/products/cake-rusk.svg",
    rating: 4.6,
    inStock: false,
    organic: false,
    description:
      "Crunchy, lightly sweet cake rusks made for dunking in chai.",
  },
  {
    id: "chicken",
    name: "Chicken (Whole, Cleaned)",
    category: "meat-fish",
    price: 620,
    unit: "kg",
    image: "/products/chicken.svg",
    rating: 4.5,
    inStock: true,
    organic: false,
    description:
      "Fresh, cleaned broiler chicken, cut and ready to cook.",
  },
  {
    id: "mutton",
    name: "Mutton (Mixed Cuts)",
    category: "meat-fish",
    price: 2400,
    unit: "kg",
    image: "/products/mutton.svg",
    rating: 4.7,
    inStock: true,
    organic: false,
    description:
      "Tender mutton with bone, ideal for karahi, nihari and biryani.",
  },
  {
    id: "rohu-fish",
    name: "Rohu Fish",
    category: "meat-fish",
    price: 750,
    unit: "kg",
    image: "/products/rohu-fish.svg",
    rating: 4.4,
    inStock: true,
    organic: false,
    description:
      "Fresh river rohu, cleaned and sliced, great for frying or curry.",
  },
  {
    id: "chakki-atta",
    name: "Chakki Atta",
    category: "pantry",
    price: 1050,
    unit: "pack",
    image: "/products/chakki-atta.svg",
    rating: 4.7,
    inStock: true,
    organic: false,
    description:
      "Stone-ground whole wheat flour for soft rotis. Pack of 5 kg.",
  },
  {
    id: "basmati-rice",
    name: "Basmati Rice",
    category: "pantry",
    price: 2100,
    unit: "pack",
    image: "/products/basmati-rice.svg",
    rating: 4.8,
    inStock: true,
    organic: false,
    description:
      "Long-grain aged basmati that cooks up fluffy. Pack of 5 kg.",
  },
  {
    id: "masoor-daal",
    name: "Masoor Daal",
    category: "pantry",
    price: 330,
    unit: "pack",
    image: "/products/masoor-daal.svg",
    rating: 4.4,
    inStock: true,
    organic: false,
    description:
      "Quick-cooking red lentils for everyday daal. Pack of 1 kg.",
  },
  {
    id: "cooking-oil",
    name: "Cooking Oil",
    category: "pantry",
    price: 520,
    unit: "litre",
    image: "/products/cooking-oil.svg",
    rating: 4.2,
    inStock: true,
    organic: false,
    description:
      "Refined cooking oil for frying and everyday cooking.",
  },
];

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(slug: string) {
  return products.filter((p) => p.category === slug);
}

export function getRelatedProducts(product: Product, limit = 4) {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}
