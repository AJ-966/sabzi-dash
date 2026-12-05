import type { Category as PrismaCategory } from "@prisma/client";
import type { Category, CategorySlug } from "@/types";

export const categoryMap: Record<PrismaCategory, Category> = {
  FRUITS: {
    slug: "fruits",
    name: "Fruits",
    description: "Seasonal fruit picked at its sweetest.",
    tint: "beet",
  },
  VEGETABLES: {
    slug: "vegetables",
    name: "Vegetables",
    description: "Sabzi fresh from the mandi every morning.",
    tint: "pista",
  },
  DAIRY_EGGS: {
    slug: "dairy-eggs",
    name: "Dairy & Eggs",
    description: "Milk, yogurt, butter and farm eggs, kept chilled.",
    tint: "mango",
  },
  BAKERY: {
    slug: "bakery",
    name: "Bakery",
    description: "Bread, rusks and buns baked daily.",
    tint: "berry",
  },
  MEAT_FISH: {
    slug: "meat-fish",
    name: "Meat & Fish",
    description: "Fresh cuts, cleaned and ready to cook.",
    tint: "beet",
  },
  PANTRY: {
    slug: "pantry",
    name: "Pantry",
    description: "Atta, rice, daal, oil and everyday essentials.",
    tint: "pista",
  },
};

export const categories = Object.values(categoryMap);
export const categoryValues = Object.keys(categoryMap) as PrismaCategory[];

export function categoryFromSlug(slug: string): PrismaCategory | undefined {
  return (Object.entries(categoryMap) as [PrismaCategory, Category][]).find(
    ([, category]) => category.slug === slug,
  )?.[0];
}

export function categoryToSlug(category: PrismaCategory): CategorySlug {
  return categoryMap[category].slug;
}

export function getCategory(slug: string): Category | undefined {
  const category = categoryFromSlug(slug);
  return category ? categoryMap[category] : undefined;
}
