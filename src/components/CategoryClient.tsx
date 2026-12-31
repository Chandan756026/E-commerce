"use client";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import ProductCard from "@/components/ProductCard";
import { useParams } from "next/navigation";
import { getCategoryById } from "@/redux/actions/categoryAction";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { getProductDisplayData } from "@/utils/productHelpers";

interface Product {
  id: number;
  slug: string;
  name: string;
  description: string;
  price: string;
  gallery: { image: string }[];
  stock: number;
  rating: number;
  final_price: string;
  discount: {
    value: number;
  };
}

interface Category {
  results: Product[];
  id: number;
  name: string;
  description?: string;
}

const CategoryClient = () => {
  const { slug } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const [sortBy, setSortBy] = useState("default");
  const [filterBy, setFilterBy] = useState("all");

  const { categoryDetails } = useSelector((state: RootState) => state.category);
  const { loading, error, category } = categoryDetails as {
    loading: boolean;
    error: string | null;
    category: Category | null;
  };

  useEffect(() => {
    if (slug) {
      dispatch(getCategoryById(slug as string));
    }
  }, [dispatch, slug]);

  const displayedProducts = useMemo(() => {
    if (!category?.results?.length) return [];
    let list = [...category.results];
    if (filterBy === "in_stock") list = list.filter((p) => p.stock > 0);
    if (filterBy === "out_of_stock") list = list.filter((p) => p.stock <= 0);
    if (sortBy === "price_asc")
      list.sort(
        (a, b) => parseFloat(a.final_price) - parseFloat(b.final_price),
      );
    if (sortBy === "price_desc")
      list.sort(
        (a, b) => parseFloat(b.final_price) - parseFloat(a.final_price),
      );
    if (sortBy === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, sortBy, filterBy]);

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto animate-pulse">
          <div className="mb-3 h-3 w-24 rounded bg-gray-200" />
          <div className="mb-8 h-8 w-48 rounded bg-gray-200" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i}>
                <div className="aspect-[3/4] rounded-2xl bg-gray-200 mb-3" />
                <div className="h-4 bg-gray-200 rounded mb-2" />
                <div className="h-4 bg-gray-200 rounded w-3/4" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pt-24 px-4">
        <div className="max-w-7xl mx-auto text-center py-16">
          <p className="text-lg font-semibold text-gray-800 mb-2">
            Something went wrong
          </p>
          <p className="text-sm text-red-500 mb-6">{error}</p>
          <Link
            href="/"
            className="inline-block rounded-full border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:border-black hover:text-black"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm text-gray-500" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-black transition-colors">
                Home
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium">
              {category?.name || "Category"}
            </li>
          </ol>
        </nav>

        {/* Header + filters */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="mb-1 block text-xs font-semibold uppercase tracking-widest text-gray-400">
              Category
            </span>
            <h1 className="text-3xl font-bold text-gray-900">
              {category?.name || "Category"}
              {category?.results?.length != null && (
                <span className="ml-3 text-lg font-normal text-gray-400">
                  ({displayedProducts.length})
                </span>
              )}
            </h1>
            {category?.description && (
              <p className="mt-1 text-sm text-gray-500">
                {category.description}
              </p>
            )}
          </div>

          {category?.results && category.results.length > 0 && (
            <div className="flex items-center gap-3">
              <SlidersHorizontal className="h-4 w-4 text-gray-400" />
              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value)}
                className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 outline-none transition focus:border-gray-400"
              >
                <option value="all">All</option>
                <option value="in_stock">In Stock</option>
                <option value="out_of_stock">Out of Stock</option>
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 outline-none transition focus:border-gray-400"
              >
                <option value="default">Sort: Default</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="name">Name: A–Z</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          )}
        </div>

        {/* Product grid */}
        {displayedProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayedProducts.map((product) => {
              const displayData = getProductDisplayData(product);
              return (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  variantId={displayData.variantId}
                  slug={product.slug}
                  img={product.gallery[0]?.image || "/placeholder.png"}
                  title={product.name}
                  desc={product.description}
                  discPrice={displayData.final_price}
                  discount={displayData.discount}
                  price={displayData.price}
                  rating={product.rating}
                  stock={displayData.stock}
                />
              );
            })}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="mb-4 text-4xl">🛍️</p>
            <p className="mb-1 text-lg font-semibold text-gray-800">
              No products found
            </p>
            <p className="mb-6 text-sm text-gray-500">
              {filterBy !== "all"
                ? "Try changing the filter."
                : "This category has no products yet. Check back soon."}
            </p>
            {filterBy !== "all" && (
              <button
                onClick={() => setFilterBy("all")}
                className="mr-3 inline-block rounded-full border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:border-black hover:text-black"
              >
                Clear filter
              </button>
            )}
            <Link
              href="/products"
              className="inline-block rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              Browse all products
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryClient;
