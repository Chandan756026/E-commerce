"use client";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { getAllCategories } from "@/redux/actions/categoryAction";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollAnimation from "./animations/ScrollAnimation";

interface Category {
  id: number;
  name: string;
  description?: string;
  gallery?: { image: string; card?: string }[];
  slug?: string;
  styles_count?: number;
  style_count?: number;
  product_count?: number;
  products_count?: number;
  total_products?: number;
  count?: number;
  products?: unknown[];
}

const getDisplayName = (category: Category) => {
  const slug = category.slug?.toLowerCase() || "";
  if (slug.includes("shirt") && !slug.includes("t-shirt")) return "Shirts";
  if (slug.includes("t-shirt") || slug.includes("tshirt")) return "T-Shirts";
  if (slug.includes("jean")) return "Jeans";
  if (category.name.length <= 2 && slug.includes("shirt")) return "Shirts";
  return category.name;
};

const getCategoryHref = (category: Category) =>
  category.slug ? `/category/${category.slug}` : "/products";

const getStylesCount = (category: Category) => {
  const count =
    category.styles_count ??
    category.style_count ??
    category.product_count ??
    category.products_count ??
    category.total_products ??
    category.count ??
    category.products?.length ??
    0;

  return Number.isFinite(Number(count)) ? Number(count) : 0;
};

const HomeCategories = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { allCategories } = useSelector((state: RootState) => state.category);

  const { loading, error, categories } = allCategories as {
    loading: boolean;
    error: string | null;
    categories: Category[] | null;
  };

  useEffect(() => {
    dispatch(getAllCategories());
  }, [dispatch]);

  if (loading) {
    return (
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto mb-10 max-w-7xl">
          <div className="mb-3 h-3 w-24 animate-pulse rounded bg-gray-200" />
          <div className="h-9 w-52 animate-pulse rounded bg-gray-200" />
        </div>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 md:grid-cols-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="aspect-[16/10] animate-pulse bg-gray-200" />
          ))}
        </div>
      </section>
    );
  }

  if (error || !categories?.length) return null;

  const featuredCategories = categories.slice(0, 4);

  return (
    <section className="bg-white px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      <ScrollAnimation animation="slideUp" delay={0.1}>
        <div className="mx-auto mb-10 flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-4xl font-black uppercase leading-none tracking-tight text-black sm:text-5xl lg:text-6xl">
              Shop by Category
            </h2>
          </div>
          {/* <Link
            href="/products"
            className="inline-flex w-fit items-center gap-2 border-b border-black pb-1 text-xs font-black uppercase tracking-[0.2em] text-black transition hover:text-[#c79500]"
          >
            All products <ArrowRight className="h-4 w-4" />
          </Link> */}
        </div>
      </ScrollAnimation>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 md:grid-cols-2">
        {featuredCategories.map((category, i) => (
          <ScrollAnimation
            key={category.id}
            animation="slideUp"
            delay={0.08 + i * 0.07}
            threshold={0.1}
            triggerOnce
            className="h-full"
          >
            <Link
              href={getCategoryHref(category)}
              className="group relative flex aspect-[16/10] overflow-hidden bg-gray-200 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
            >
              {category.gallery?.[0]?.card ||
              getDisplayName(category) === "Shirts" ? (
                <img
                  src={category.gallery?.[0]?.card || "/shirts.png"}
                  alt={getDisplayName(category)}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">
                  <span className="text-4xl font-bold text-gray-500">
                    {getDisplayName(category).charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-7">
                <span className="mb-1 text-xs font-medium text-white/60">
                  {getStylesCount(category)} Styles
                </span>
                <div className="flex flex-row justify-between gap-0.5">
                  <h3 className="mb-3 text-3xl font-black uppercase leading-none text-white sm:text-4xl">
                    {getDisplayName(category)}
                  </h3>

                  <span className="inline-flex w-fit items-center gap-1.5 text-xs font-black uppercase tracking-[0.15em] text-white transition group-hover:text-[#f2b705]">
                    Shop Now <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </Link>
          </ScrollAnimation>
        ))}
      </div>

      <div className="mt-8 flex justify-center sm:hidden">
        <Link
          href="/products"
          className="inline-flex min-h-11 items-center gap-1.5 border border-black px-5 py-2.5 text-xs font-black uppercase tracking-[0.18em] text-black transition hover:bg-black hover:text-white"
        >
          All products <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
};

export default HomeCategories;
