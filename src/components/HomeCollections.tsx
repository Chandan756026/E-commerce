/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect } from "react";
import ScrollAnimation from "./animations/ScrollAnimation";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { getAllCollections } from "@/redux/actions/collectionAction";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CollectionItem {
  gallery: any;
  images: { image: string }[];
  name: string;
  description: string;
  rating: number;
  price: string;
  stock: number;
  id: number;
  slug: string;
}

const SkeletonCard = ({ className = "" }: { className?: string }) => (
  <div className={`animate-pulse bg-gray-200 ${className}`} />
);

const HomeCollections = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { allCollections } = useSelector(
    (state: RootState) => state.collection,
  );
  const { loading, collections } = allCollections as {
    loading: boolean;
    collections: CollectionItem[] | null;
  };

  useEffect(() => {
    dispatch(getAllCollections());
  }, [dispatch]);

  const items = collections?.slice(0, 3) ?? [];

  return (
    <section className="bg-[#f3f4f0] px-4 py-14 sm:px-6 lg:px-10 lg:py-24">
      <ScrollAnimation animation="slideUp" delay={0.1}>
        <div className="mx-auto mb-10 flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="mb-3 block text-[11px] font-black uppercase tracking-[0.35em] text-gray-400">
              Curated for you
            </span>
            <h2 className="text-4xl font-black uppercase leading-none tracking-tight text-black sm:text-5xl lg:text-6xl">
              Featured Collections
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex w-fit items-center gap-2 border-b border-black pb-1 text-xs font-black uppercase tracking-[0.2em] text-black transition hover:text-[#c79500]"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </ScrollAnimation>

      {loading ? (
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <SkeletonCard key={i} className="aspect-[4/5] lg:max-h-[520px]" />
          ))}
        </div>
      ) : items.length === 0 ? null : (
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <ScrollAnimation
              key={item.id}
              animation="slideUp"
              delay={0.1 + i * 0.1}
              threshold={0.1}
              triggerOnce
              className="h-full"
            >
              <Link
                href={`/collection/${item.slug || item.id}`}
                className="group relative flex aspect-[4/5] w-full overflow-hidden bg-gray-200 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 lg:max-h-[520px]"
              >
                <img
                  src={item.images[0]?.image || "/cover1.jpg"}
                  alt={item.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-7">
                  <span className="mb-2 text-[11px] font-black uppercase tracking-[0.28em] text-white/60">
                    Collection
                  </span>
                  <h3 className="mb-3 text-3xl font-black uppercase leading-none text-white">
                    {item.name}
                  </h3>
                  {item.description && (
                    <p className="mb-4 line-clamp-2 text-sm text-white/70">
                      {item.description}
                    </p>
                  )}
                  <span className="inline-flex w-fit items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-white transition group-hover:text-[#f2b705]">
                    Shop Now <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </ScrollAnimation>
          ))}
        </div>
      )}

      <div className="mt-6 flex justify-center sm:hidden">
        <Link
          href="/products"
          className="inline-flex min-h-11 items-center gap-1.5 border border-black px-5 py-2.5 text-xs font-black uppercase tracking-[0.18em] text-black transition hover:bg-black hover:text-white"
        >
          View all collections <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
};

export default HomeCollections;
