"use client";
import { addToCart } from "@/redux/actions/cartAction";
import { deleteWishlist, getAllWishlist } from "@/redux/actions/wishlistAction";
import { AppDispatch, RootState } from "@/redux/store";
import { Alert } from "@mui/material";
import { useSession } from "next-auth/react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useDispatch, useSelector } from "react-redux";

const Wishlist = () => {
  const { data } = useSession();
  const dispatch = useDispatch<AppDispatch>();
  const [showCartError, setShowCartError] = useState(false);
  const [showCartSuccess, setShowCartSuccess] = useState(false);
  const [cartLoadingId, setCartLoadingId] = useState<number | null>(null);
  const { createCart } = useSelector((state: RootState) => state.cart);
  const { allWishlists } = useSelector((state: RootState) => state.wishlist);
  const { wishlists } = allWishlists as {
    wishlists: {
      product: {
        id: number;
        gallery?: { image: string }[];
        image_url?: string | null;
        name: string;
        description: string;
        slug: string;
      };
      variant: {
        id: number;
        sku: string;
        price: number;
        final_price: number;
        color: string;
        size: string;
        stock: number;
      };
    }[];
  };
  const { wishlist } = useSelector(
    (state: RootState) => state.wishlist.deleteWishlist,
  );
  useEffect(() => {
    dispatch(getAllWishlist(data?.user?.accessToken));
  }, [dispatch, data, wishlist]);

  const handleRemoveWishlist = (variantId: number) => {
    dispatch(deleteWishlist(data?.user?.accessToken, variantId));
  };
  const {
    loading: cartLoading,
    error: cartError,
    cart,
  } = createCart as {
    loading: boolean;
    error: string | null;
    cart: string | null;
  };
  const handleAddToCart = (variant_id: number, quantity: number) => {
    setCartLoadingId(variant_id);
    dispatch(addToCart(data?.user?.accessToken, variant_id, quantity)).finally(
      () => {
        setCartLoadingId(null);
      },
    );
  };
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (cartError) {
      setShowCartError(true);
      const timer = setTimeout(() => {
        setShowCartError(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [cartError]);

  useEffect(() => {
    if (cart) {
      setShowCartSuccess(true);
      const timer = setTimeout(() => {
        setShowCartSuccess(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [cart]);

  // Create portal for alerts to render at document body level
  const AlertPortal = ({ children }: { children: React.ReactNode }) => {
    if (hydrated && typeof document !== "undefined") {
      return createPortal(children, document.body);
    }
    return null;
  };
  useEffect(() => {
    setHydrated(true);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--background)] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <AlertPortal>
        {cartError && showCartError && (
          <div className="fixed top-20 right-4 left-4 sm:left-auto sm:w-96 z-[9999] shadow-2xl">
            <Alert severity="error" onClose={() => setShowCartError(false)}>
              Failed to add to cart
            </Alert>
          </div>
        )}

        {cart && showCartSuccess && (
          <div className="fixed top-20 right-4 left-4 sm:left-auto sm:w-96 z-[9999] shadow-2xl">
            <Alert severity="success" onClose={() => setShowCartSuccess(false)}>
              Added to cart
            </Alert>
          </div>
        )}
      </AlertPortal>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Your Wishlist
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {wishlists?.length || 0}{" "}
            {wishlists?.length === 1 ? "item" : "items"} saved for later
          </p>
        </div>

        {/* Items */}
        {wishlists?.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-gray-500 mb-8 max-w-sm">
              Save items you love and find them all here when you&apos;re ready.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {wishlists?.map((i, index) => {
              const product = i.product;
              const variant = i.variant;
              const unitPrice = variant?.final_price ?? variant?.price;
              return (
              <div
                className="flex flex-col sm:flex-row gap-5 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                key={index}
              >
                <div className="relative flex-shrink-0 self-center sm:self-start">
                  <img
                    className="w-28 h-28 rounded-xl object-cover bg-gray-50"
                    src={
                      product?.gallery?.[0]?.image ||
                      product?.image_url ||
                      "/placeholder.png"
                    }
                    width={112}
                    height={112}
                    alt={product?.name}
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-lg font-semibold text-gray-900 leading-snug">
                      {product?.name}
                    </h2>
                    <p className="text-lg font-bold text-gray-900 whitespace-nowrap">
                      Rs. {unitPrice}
                    </p>
                  </div>
                  {product?.description && (
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                      {product.description}
                    </p>
                  )}
                  {(variant?.color || variant?.size) && (
                    <div className="flex gap-2 mt-2 flex-wrap">
                      {variant?.color && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                          {variant.color}
                        </span>
                      )}
                      {variant?.size && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                          {variant.size}
                        </span>
                      )}
                    </div>
                  )}
                  {variant?.stock > 0 ? (
                    <span className="inline-flex items-center gap-1.5 mt-2 text-xs font-medium text-green-700 w-fit">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                      In stock
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 mt-2 text-xs font-medium text-red-600 w-fit">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                      Out of stock
                    </span>
                  )}

                  <div className="flex items-center gap-3 mt-auto pt-4 flex-wrap">
                    <button
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-black text-white text-sm font-semibold rounded-xl hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(variant.id, 1);
                      }}
                      disabled={
                        (cartLoading && cartLoadingId === variant?.id) ||
                        !variant?.id ||
                        variant?.stock <= 0
                      }
                    >
                      {cartLoading && cartLoadingId === variant?.id ? (
                        <div className="w-4 h-4 animate-spin border-2 border-t-transparent border-white rounded-full" />
                      ) : (
                        <>
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                            />
                          </svg>
                          Add to Cart
                        </>
                      )}
                    </button>
                    <button
                      className="inline-flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600 font-medium transition-colors"
                      onClick={() => handleRemoveWishlist(variant.id)}
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        )}

        {wishlists?.length > 0 && (
          <div className="mt-8 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-black transition-colors font-medium"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
