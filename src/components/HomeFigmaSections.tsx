"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSession } from "next-auth/react";
import type { AppDispatch, RootState } from "@/redux/store";
import { getAllProduct } from "@/redux/actions/productAction";
import { addToCart } from "@/redux/actions/cartAction";
import { getHeaderCategories } from "@/redux/actions/categoryAction";
import { getProductDisplayData } from "@/utils/productHelpers";
import {
  getCategoryDisplayName,
  getCategoryHref,
  getCategoryImage,
} from "@/utils/categoryHelpers";
import type { NavigationCategory } from "@/utils/categoryHelpers";

export const CategoryShortcutStrip = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    categories: headerCategories,
    loading,
    loaded,
  } = useSelector((state: RootState) => state.category.headerCategories) as {
    categories: NavigationCategory[];
    loading: boolean;
    loaded: boolean;
  };

  useEffect(() => {
    if (!loaded && !loading) {
      dispatch(getHeaderCategories());
    }
  }, [dispatch, loaded, loading]);

  const shortcuts = headerCategories.slice(0, 4);

  if (!loading && shortcuts.length === 0) return null;

  return (
    <section className="border-b border-gray-200 bg-white">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {loading && shortcuts.length === 0
          ? [...Array(4)].map((_, index) => (
              <div
                key={index}
                className="flex min-h-[86px] items-center justify-between border-t border-gray-200 px-7 sm:border-r lg:min-h-[88px] lg:justify-center lg:px-10"
              >
                <div className="flex items-center gap-4">
                  <span className="h-11 w-11 animate-pulse rounded-full bg-gray-200" />
                  <span className="h-4 w-24 animate-pulse rounded bg-gray-200" />
                </div>
              </div>
            ))
          : shortcuts.map((category) => {
              const title = getCategoryDisplayName(category);
              const image =
                getCategoryImage(category) ||
                (title.toLowerCase() === "shirts" ? "/shirts.png" : "");

              return (
                <Link
                  key={category.id}
                  href={getCategoryHref(category)}
                  className="group flex min-h-[86px] items-center justify-between border-t border-gray-200 px-7 transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black focus:ring-inset sm:border-r lg:min-h-[88px] lg:justify-center lg:gap-8 lg:px-10"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-gray-200">
                      {image ? (
                        <img
                          src={image}
                          alt={title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <span className="text-sm font-black uppercase text-gray-500">
                          {title.charAt(0)}
                        </span>
                      )}
                    </span>
                    <h2 className="text-sm font-black uppercase leading-none tracking-[0.12em] text-black">
                      {title}
                    </h2>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400 transition group-hover:translate-x-1 group-hover:text-black" />
                </Link>
              );
            })}
      </div>
    </section>
  );
};

const EssentialSkeleton = () => (
  <div className="animate-pulse">
    <div className="aspect-[4/5] bg-gray-200" />
    <div className="mt-4 h-4 w-3/4 rounded bg-gray-200" />
    <div className="mt-2 h-4 w-20 rounded bg-gray-200" />
  </div>
);

export const EssentialTeesSection = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { data } = useSession();
  const { allProducts } = useSelector((state: RootState) => state.product);
  const { products, loading } = allProducts as {
    products: {
      gallery: { image?: string; card?: string }[];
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
  };

  useEffect(() => {
    if (!products?.length) {
      dispatch(getAllProduct(20));
    }
  }, [dispatch, products?.length]);

  const essentials = products
    .filter((product) => /tee|t-?shirt/i.test(product.name))
    .slice(0, 4);
  const fallback = products.slice(8, 12);
  const items = essentials.length >= 4 ? essentials : fallback;

  return (
    <section className="bg-[#f3f4f0] px-4 py-14 sm:px-6 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <span className="mb-3 block text-[11px] font-black uppercase tracking-[0.35em] text-gray-300">
            Wardrobe Staples
          </span>
          <h2 className="text-4xl font-black uppercase leading-none tracking-tight text-black sm:text-5xl lg:text-6xl">
            Essential Tees
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
            Simple. Comfortable. Always in style.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {loading
            ? [...Array(4)].map((_, i) => <EssentialSkeleton key={i} />)
            : items.map((item) => {
                const display = getProductDisplayData(item);
                const image = item.gallery?.[0]?.card || "/cover2.jpg";
                return (
                  <article key={item.id} className="group">
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#f2f2f2]">
                      <Link href={`/product/${item.slug}`}>
                        <img
                          src={image}
                          alt={item.name}
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />
                      </Link>
                      <button
                        type="button"
                        disabled={!display.variantId || display.stock <= 0}
                        onClick={() => {
                          if (display.variantId) {
                            dispatch(
                              addToCart(
                                data?.user?.accessToken,
                                display.variantId,
                                1,
                              ),
                            );
                          }
                        }}
                        className="absolute inset-x-3 bottom-3 translate-y-2 bg-black px-4 py-3 text-xs font-black uppercase tracking-[0.18em] text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 disabled:cursor-not-allowed disabled:bg-gray-400"
                      >
                        {display.stock <= 0 ? "Sold out" : "Quick add"}
                      </button>
                    </div>
                    <Link
                      href={`/product/${item.slug}`}
                      className="mt-4 block text-base font-bold text-black"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-sm font-black text-black">
                      Rs. {display.final_price}
                    </p>
                  </article>
                );
              })}
        </div>
      </div>
    </section>
  );
};

const limitedDropInitialCountdown = [
  { value: "03", label: "Days" },
  { value: "07", label: "Hours" },
  { value: "44", label: "Minutes" },
  { value: "09", label: "Seconds" },
];

const LIMITED_DROP_STORAGE_KEY = "urban-casual-limited-drop-ends-at";
const LIMITED_DROP_DURATION_MS = (((3 * 24 + 7) * 60 + 44) * 60 + 9) * 1000;

const formatTimeUnit = (value: number) => String(value).padStart(2, "0");

const getCountdown = (endsAt: number) => {
  const remaining = Math.max(0, endsAt - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [
    { value: formatTimeUnit(days), label: "Days" },
    { value: formatTimeUnit(hours), label: "Hours" },
    { value: formatTimeUnit(minutes), label: "Minutes" },
    { value: formatTimeUnit(seconds), label: "Seconds" },
  ];
};

const getLimitedDropEndsAt = () => {
  const saved = Number(localStorage.getItem(LIMITED_DROP_STORAGE_KEY));

  if (Number.isFinite(saved) && saved > Date.now()) {
    return saved;
  }

  const nextEndsAt = Date.now() + LIMITED_DROP_DURATION_MS;
  localStorage.setItem(LIMITED_DROP_STORAGE_KEY, String(nextEndsAt));
  return nextEndsAt;
};

export const LimitedDropSection = () => {
  const [countdown, setCountdown] = useState(limitedDropInitialCountdown);

  useEffect(() => {
    let endsAt = getLimitedDropEndsAt();
    const updateCountdown = () => {
      if (Date.now() >= endsAt) {
        endsAt = Date.now() + LIMITED_DROP_DURATION_MS;
        localStorage.setItem(LIMITED_DROP_STORAGE_KEY, String(endsAt));
      }

      setCountdown(getCountdown(endsAt));
    };

    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="bg-white">
      <div className="bg-[#202020] px-4 py-20 text-white sm:px-8 sm:py-24 lg:px-16 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:min-h-[330px] lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <span className="mb-7 block text-[11px] font-black uppercase tracking-[0.42em] text-white/28">
              Hurry, Selling Fast
            </span>
            <h2 className="text-5xl font-black uppercase leading-[0.88] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl">
              Limited Drop
            </h2>
            <p className="mt-7 max-w-lg text-base leading-7 text-white/58 sm:text-lg">
              Exclusive styles. One chance to grab them.
            </p>
            <Link
              href="/products"
              className="mt-10 inline-flex min-h-16 items-center gap-4 bg-white px-8 text-xs font-black uppercase tracking-[0.22em] text-black transition hover:bg-[#f2b705]"
            >
              Shop the drop <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex flex-wrap items-end justify-start gap-x-6 gap-y-7 lg:justify-end xl:gap-x-10">
            {countdown.map((item, index) => (
              <div
                key={item.label}
                className="flex items-start gap-x-6 xl:gap-x-10"
              >
                <div className="text-center">
                  <p className="text-6xl font-black leading-none tracking-tight text-white sm:text-7xl lg:text-6xl">
                    {item.value}
                  </p>
                  <p className="mt-4 text-[10px] font-black uppercase tracking-[0.24em] text-white/32">
                    {item.label}
                  </p>
                </div>
                {index < countdown.length - 1 ? (
                  <span className="mt-1 hidden text-6xl font-black leading-none text-white/22 sm:block lg:text-5xl">
                    :
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
