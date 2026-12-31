export interface NavigationCategory {
  id: number;
  name: string;
  slug?: string | null;
  gallery?: { image?: string; card?: string }[];
}

export const getCategoryHref = (category: NavigationCategory) =>
  `/category/${category.slug || category.id}`;

export const getCategoryDisplayName = (category: NavigationCategory) => {
  const slug = category.slug?.toLowerCase() || "";

  if (slug.includes("shirt") && !slug.includes("t-shirt")) return "Shirts";
  if (slug.includes("t-shirt") || slug.includes("tshirt")) return "T-Shirts";
  if (slug.includes("jean")) return "Jeans";
  if (category.name.length <= 2 && slug.includes("shirt")) return "Shirts";

  return category.name;
};

export const getCategoryImage = (category: NavigationCategory) =>
  category.gallery?.[0]?.card || category.gallery?.[0]?.image || "";

export const findJeansCategory = (categories: NavigationCategory[]) =>
  categories.find((category) => {
    const slug = category.slug?.toLowerCase() || "";
    const name = category.name.toLowerCase();

    return slug.includes("jean") || name.includes("jean");
  });
