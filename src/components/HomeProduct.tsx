/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/redux/store";
import { getAllProduct } from "@/redux/actions/productAction";
import ScrollAnimation from "./animations/ScrollAnimation";
import { getProductDisplayData } from "@/utils/productHelpers";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    refreshToken?: string;
    user: {
      id?: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      accessToken?: string | null;
      refreshToken?: string | null;
    };
  }

  interface User {
    id?: string;
    accessToken?: string;
    refreshToken?: string;
  }
}

interface propsType {
  name: string;
  eyebrow: string;
  subtitle: string;
  startIndex?: number;
  limit?: number;
}

const ProductCardSkeleton = () => (
  <div className="w-full animate-pulse">
    <div className="mb-4 aspect-[3/4] w-full bg-gray-200" />
    <div className="space-y-2">
      <div className="h-3 w-16 rounded bg-gray-200" />
      <div className="h-4 w-3/4 rounded bg-gray-200" />
      <div className="h-4 w-1/3 rounded bg-gray-200" />
    </div>
  </div>
);

const NewProduct: React.FC<propsType> = (props) => {
  const dispatch = useDispatch<AppDispatch>();
  const { allProducts } = useSelector((state: RootState) => state.product);
  const { products, loading } = allProducts as {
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
  };

  useEffect(() => {
    dispatch(getAllProduct(20));
  }, [dispatch]);

  const startIndex = props.startIndex ?? 0;
  const limit = props.limit ?? 4;
  const sectionProducts = products.slice(startIndex, startIndex + limit);

  return (
    <section className="relative bg-white px-4 py-14 sm:px-6 lg:px-10 lg:py-24">
      <ScrollAnimation animation="slideUp" delay={0.1}>
        <div className="mx-auto mb-10 flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-end sm:justify-between lg:mb-12">
          <div>
            <span className="mb-3 block text-[11px] font-black uppercase tracking-[0.35em] text-gray-300">
              {props.eyebrow}
            </span>
            <h2 className="text-4xl font-black uppercase leading-none tracking-tight text-black sm:text-4xl lg:text-5xl">
              {props.name}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
              {props.subtitle}
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex w-fit items-center gap-2 border-b border-black pb-1 text-xs font-black uppercase tracking-[0.2em] text-black transition hover:text-[#c79500]"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </ScrollAnimation>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {loading
          ? [...Array(4)].map((_, i) => <ProductCardSkeleton key={i} />)
          : sectionProducts.map((item, index) => {
              const displayData = getProductDisplayData(item);
              return (
                <ScrollAnimation
                  key={index}
                  animation="slideUp"
                  delay={0.2 + index * 0.1}
                  threshold={0.1}
                  triggerOnce={true}
                >
                  <ProductCard
                    img={item.gallery?.[0]?.card || "/logo.png"}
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
                </ScrollAnimation>
              );
            })}
      </div>
      <div className="mt-10 flex justify-center sm:hidden">
        <Link
          href="/products"
          className="inline-flex min-h-11 items-center gap-1.5 border border-black px-5 py-2.5 text-xs font-black uppercase tracking-[0.18em] text-black transition hover:bg-black hover:text-white"
        >
          View all products <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
};

export default NewProduct;
