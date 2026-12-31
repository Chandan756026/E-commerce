/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { getAllProduct } from "@/redux/actions/productAction";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { getProductDisplayData } from "@/utils/productHelpers";

const PRODUCTS_PAGE_SIZE = 12;

const ProductsClient = ({
  currentPage = 1,
  searchQuery = "",
}: {
  currentPage?: number;
  searchQuery?: string;
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { allProducts } = useSelector((state: RootState) => state.product);
  const { products, loading, error, count, pageSize } = allProducts as {
    products: {
      gallery: any;
      name: string;
      description: string;
      price: string;
      final_price: string;
      discount: { value: number };
      stock: number;
      id: number;
      slug: string;
    }[];
    loading: boolean;
    error: string | null;
    count: number;
    pageSize: number;
  };

  const [sortBy, setSortBy] = useState("default");
  const [filterBy, setFilterBy] = useState("all");
  const normalizedSearch = searchQuery.trim().toLowerCase();
  const totalPages = Math.max(
    1,
    Math.ceil((count || 0) / (pageSize || PRODUCTS_PAGE_SIZE)),
  );

  useEffect(() => {
    dispatch(getAllProduct(PRODUCTS_PAGE_SIZE, currentPage, searchQuery));
  }, [currentPage, dispatch, searchQuery]);

  const getPageHref = (page: number) => {
    const params = new URLSearchParams();

    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    if (page > 1) params.set("page", String(page));

    const query = params.toString();
    return query ? `/products?${query}` : "/products";
  };

  const displayedProducts = useMemo(() => {
    if (!products?.length) return [];
    let list = [...products];
    if (normalizedSearch) {
      list = list.filter((product) => {
        const searchable = [product.name, product.description, product.slug]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchable.includes(normalizedSearch);
      });
    }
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
    return list;
  }, [products, sortBy, filterBy, normalizedSearch]);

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
            <li className="text-gray-900 font-medium">All Products</li>
          </ol>
        </nav>

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="mb-1 block text-xs font-semibold uppercase tracking-widest text-gray-400">
              Browse
            </span>
            <h1 className="text-3xl font-bold text-gray-900">
              {normalizedSearch ? `Search: ${searchQuery}` : "All Products"}
              {!loading && count > 0 && (
                <span className="ml-3 text-lg font-normal text-gray-400">
                  ({count})
                </span>
              )}
            </h1>
          </div>

          {!loading && !error && products?.length > 0 && (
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
              </select>
            </div>
          )}
        </div>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 rounded-2xl aspect-[3/4] mb-3" />
                <div className="h-4 bg-gray-200 rounded mb-2" />
                <div className="h-4 bg-gray-200 rounded w-2/3" />
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="text-center py-16 text-red-500">
            <p className="text-lg font-medium">Failed to load products</p>
            <p className="text-sm mt-2">{error}</p>
            <button
              onClick={() =>
                dispatch(
                  getAllProduct(PRODUCTS_PAGE_SIZE, currentPage, searchQuery),
                )
              }
              className="mt-4 px-6 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition text-sm font-medium"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && displayedProducts.length === 0 && (
          <div className="text-center py-24">
            <p className="text-4xl mb-4">🛍️</p>
            <p className="text-lg font-semibold text-gray-800 mb-1">
              No products found
            </p>
            <p className="text-sm text-gray-500 mb-6">
              {normalizedSearch
                ? "Try a different search term."
                : filterBy !== "all"
                  ? "Try changing the filter."
                  : "Check back soon for new arrivals."}
            </p>
            {normalizedSearch ? (
              <Link
                href="/products"
                className="inline-block rounded-full border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:border-black hover:text-black"
              >
                Clear search
              </Link>
            ) : filterBy !== "all" ? (
              <button
                onClick={() => setFilterBy("all")}
                className="inline-block rounded-full border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:border-black hover:text-black"
              >
                Clear filter
              </button>
            ) : null}
            <div className="mt-4">
              <Link href="/" className="text-sm text-black underline">
                Back to Home
              </Link>
            </div>
          </div>
        )}

        {!loading && !error && displayedProducts.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {displayedProducts.map((item) => {
                const displayData = getProductDisplayData(item);
                return (
                  <ProductCard
                    key={item.id}
                    img={item.gallery?.[0]?.card || "/placeholder.png"}
                    title={item.name}
                    desc={item.description}
                    rating={4}
                    discPrice={displayData.final_price}
                    discount={displayData.discount}
                    price={displayData.price}
                    stock={displayData.stock}
                    id={item.id}
                    variantId={displayData.variantId}
                    slug={item.slug}
                  />
                );
              })}
            </div>

            {totalPages > 1 && (
              <nav
                className="mt-12 flex flex-wrap items-center justify-center gap-2"
                aria-label="Product pagination"
              >
                <Link
                  href={getPageHref(Math.max(1, currentPage - 1))}
                  aria-disabled={currentPage <= 1}
                  className={`min-h-10 border px-4 py-2 text-sm font-semibold transition ${
                    currentPage <= 1
                      ? "pointer-events-none border-gray-200 text-gray-300"
                      : "border-gray-300 text-gray-700 hover:border-black hover:text-black"
                  }`}
                >
                  Previous
                </Link>

                {Array.from({ length: totalPages }, (_, index) => index + 1)
                  .filter(
                    (page) =>
                      page === 1 ||
                      page === totalPages ||
                      Math.abs(page - currentPage) <= 1,
                  )
                  .map((page, index, pages) => {
                    const showGap = index > 0 && page - pages[index - 1] > 1;

                    return (
                      <span key={page} className="flex items-center gap-2">
                        {showGap && (
                          <span className="px-1 text-sm text-gray-400">
                            ...
                          </span>
                        )}
                        <Link
                          href={getPageHref(page)}
                          aria-current={
                            page === currentPage ? "page" : undefined
                          }
                          className={`flex h-10 min-w-10 items-center justify-center border px-3 text-sm font-semibold transition ${
                            page === currentPage
                              ? "border-black bg-black text-white"
                              : "border-gray-300 text-gray-700 hover:border-black hover:text-black"
                          }`}
                        >
                          {page}
                        </Link>
                      </span>
                    );
                  })}

                <Link
                  href={getPageHref(Math.min(totalPages, currentPage + 1))}
                  aria-disabled={currentPage >= totalPages}
                  className={`min-h-10 border px-4 py-2 text-sm font-semibold transition ${
                    currentPage >= totalPages
                      ? "pointer-events-none border-gray-200 text-gray-300"
                      : "border-gray-300 text-gray-700 hover:border-black hover:text-black"
                  }`}
                >
                  Next
                </Link>
              </nav>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ProductsClient;
