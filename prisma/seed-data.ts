type SeedProduct = {
  name: string;
  category:
    | "FRUITS"
    | "VEGETABLES"
    | "DAIRY_EGGS"
    | "BAKERY"
    | "MEAT_FISH"
    | "PANTRY";
  price: number;
  unit: "KG" | "DOZEN" | "LITRE" | "BUNCH" | "PACK" | "PIECE";
  image: string;
  rating: number;
  inStock: boolean;
  organic: boolean;
  description: string;
};

export const seedProducts = [
  {
    name: "Kashmiri Apples",
    category: "FRUITS",
    price: 320,
    unit: "KG",
    image: "/products/kashmiri-apples.svg",
    rating: 4.8,
    inStock: true,
    organic: false,
    description:
      "Crisp, juicy red apples from the valleys of Kashmir. Sweet with a gentle tang.",
  },
  {
    name: "Sindhri Mangoes",
    category: "FRUITS",
    price: 480,
    unit: "KG",
    image: "/products/sindhri-mangoes.svg",
    rating: 4.9,
    inStock: true,
    organic: false,
    description:
      "Golden, fibre-free Sindhri mangoes, ripened naturally and packed with sweetness.",
  },
  {
    name: "Bananas",
    category: "FRUITS",
    price: 160,
    unit: "DOZEN",
    image: "/products/bananas.svg",
    rating: 4.5,
    inStock: true,
    organic: false,
    description: "Ripe, creamy bananas. A quick breakfast, shake or snack.",
  },
  {
    name: "Kinnow Oranges",
    category: "FRUITS",
    price: 240,
    unit: "DOZEN",
    image: "/products/kinnow-oranges.svg",
    rating: 4.6,
    inStock: true,
    organic: false,
    description:
      "Tangy-sweet kinnow from Sargodha, easy to peel and full of juice.",
  },
  {
    name: "Pomegranates",
    category: "FRUITS",
    price: 450,
    unit: "KG",
    image: "/products/pomegranates.svg",
    rating: 4.7,
    inStock: false,
    organic: false,
    description:
      "Ruby-red pomegranates with sweet, juicy seeds. Great for chaat and juice.",
  },
  {
    name: "Fresh Palak",
    category: "VEGETABLES",
    price: 90,
    unit: "BUNCH",
    image: "/products/fresh-palak.svg",
    rating: 4.6,
    inStock: true,
    organic: true,
    description:
      "Tender spinach leaves, washed and ready for saag, parathas or soups.",
  },
  {
    name: "Tomatoes",
    category: "VEGETABLES",
    price: 140,
    unit: "KG",
    image: "/products/tomatoes.svg",
    rating: 4.4,
    inStock: true,
    organic: false,
    description: "Firm red tomatoes for salans, salads and chutneys.",
  },
  {
    name: "Onions",
    category: "VEGETABLES",
    price: 120,
    unit: "KG",
    image: "/products/onions.svg",
    rating: 4.3,
    inStock: true,
    organic: false,
    description:
      "Everyday onions with a strong flavour, the base of every good curry.",
  },
  {
    name: "Potatoes",
    category: "VEGETABLES",
    price: 90,
    unit: "KG",
    image: "/products/potatoes.svg",
    rating: 4.4,
    inStock: true,
    organic: false,
    description:
      "Versatile potatoes for aloo curry, fries, samosas and more.",
  },
  {
    name: "Okra (Bhindi)",
    category: "VEGETABLES",
    price: 260,
    unit: "KG",
    image: "/products/okra.svg",
    rating: 4.5,
    inStock: true,
    organic: true,
    description:
      "Young, tender bhindi pods, perfect for stir-fries and masala.",
  },
  {
    name: "Fresh Milk",
    category: "DAIRY_EGGS",
    price: 330,
    unit: "LITRE",
    image: "/products/fresh-milk.svg",
    rating: 4.8,
    inStock: true,
    organic: false,
    description:
      "Full-cream farm milk, chilled and delivered the same morning.",
  },
  {
    name: "Farm Eggs",
    category: "DAIRY_EGGS",
    price: 420,
    unit: "DOZEN",
    image: "/products/farm-eggs.svg",
    rating: 4.7,
    inStock: true,
    organic: true,
    description: "Free-range farm eggs with deep golden yolks.",
  },
  {
    name: "Plain Yogurt",
    category: "DAIRY_EGGS",
    price: 280,
    unit: "KG",
    image: "/products/plain-yogurt.svg",
    rating: 4.6,
    inStock: true,
    organic: false,
    description: "Thick, creamy dahi set fresh every day. No additives.",
  },
  {
    name: "Desi Butter",
    category: "DAIRY_EGGS",
    price: 650,
    unit: "PACK",
    image: "/products/desi-butter.svg",
    rating: 4.7,
    inStock: true,
    organic: false,
    description:
      "Rich, golden butter churned the traditional way. Pack of 250 g.",
  },
  {
    name: "Sandwich Bread",
    category: "BAKERY",
    price: 180,
    unit: "PACK",
    image: "/products/sandwich-bread.svg",
    rating: 4.3,
    inStock: true,
    organic: false,
    description:
      "Soft sliced loaf baked this morning, ideal for toast and sandwiches.",
  },
  {
    name: "Fresh Naan",
    category: "BAKERY",
    price: 100,
    unit: "PACK",
    image: "/products/fresh-naan.svg",
    rating: 4.5,
    inStock: true,
    organic: false,
    description: "Pack of 4 freshly baked naans, soft with crisp edges.",
  },
  {
    name: "Cake Rusk",
    category: "BAKERY",
    price: 220,
    unit: "PACK",
    image: "/products/cake-rusk.svg",
    rating: 4.6,
    inStock: false,
    organic: false,
    description:
      "Crunchy, lightly sweet cake rusks made for dunking in chai.",
  },
  {
    name: "Chicken (Whole, Cleaned)",
    category: "MEAT_FISH",
    price: 620,
    unit: "KG",
    image: "/products/chicken.svg",
    rating: 4.5,
    inStock: true,
    organic: false,
    description:
      "Fresh, cleaned broiler chicken, cut and ready to cook.",
  },
  {
    name: "Mutton (Mixed Cuts)",
    category: "MEAT_FISH",
    price: 2400,
    unit: "KG",
    image: "/products/mutton.svg",
    rating: 4.7,
    inStock: true,
    organic: false,
    description:
      "Tender mutton with bone, ideal for karahi, nihari and biryani.",
  },
  {
    name: "Rohu Fish",
    category: "MEAT_FISH",
    price: 750,
    unit: "KG",
    image: "/products/rohu-fish.svg",
    rating: 4.4,
    inStock: true,
    organic: false,
    description: "Fresh river rohu, cleaned and sliced, great for frying or curry.",
  },
  {
    name: "Chakki Atta",
    category: "PANTRY",
    price: 1050,
    unit: "PACK",
    image: "/products/chakki-atta.svg",
    rating: 4.7,
    inStock: true,
    organic: false,
    description:
      "Stone-ground whole wheat flour for soft rotis. Pack of 5 kg.",
  },
  {
    name: "Basmati Rice",
    category: "PANTRY",
    price: 2100,
    unit: "PACK",
    image: "/products/basmati-rice.svg",
    rating: 4.8,
    inStock: true,
    organic: false,
    description:
      "Long-grain aged basmati that cooks up fluffy. Pack of 5 kg.",
  },
  {
    name: "Masoor Daal",
    category: "PANTRY",
    price: 330,
    unit: "PACK",
    image: "/products/masoor-daal.svg",
    rating: 4.4,
    inStock: true,
    organic: false,
    description:
      "Quick-cooking red lentils for everyday daal. Pack of 1 kg.",
  },
  {
    name: "Cooking Oil",
    category: "PANTRY",
    price: 520,
    unit: "LITRE",
    image: "/products/cooking-oil.svg",
    rating: 4.2,
    inStock: true,
    organic: false,
    description:
      "Refined cooking oil for frying and everyday cooking.",
  },
] satisfies SeedProduct[];
