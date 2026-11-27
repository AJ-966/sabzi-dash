import type { Category } from "@/types";

export const categories: Category[] = [
  {
    slug: "fruits",
    name: "Fruits",
    description: "Seasonal fruit picked at its sweetest.",
    tint: "beet",
  },
  {
    slug: "vegetables",
    name: "Vegetables",
    description: "Sabzi fresh from the mandi every morning.",
    tint: "pista",
  },
  {
    slug: "dairy-eggs",
    name: "Dairy & Eggs",
    description: "Milk, yogurt, butter and farm eggs, kept chilled.",
    tint: "mango",
  },
  {
    slug: "bakery",
    name: "Bakery",
    description: "Bread, rusks and buns baked daily.",
    tint: "berry",
  },
  {
    slug: "meat-fish",
    name: "Meat & Fish",
    description: "Fresh cuts, cleaned and ready to cook.",
    tint: "beet",
  },
  {
    slug: "pantry",
    name: "Pantry",
    description: "Atta, rice, daal, oil and everyday essentials.",
    tint: "pista",
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
