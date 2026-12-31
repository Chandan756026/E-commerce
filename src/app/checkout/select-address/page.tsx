"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { getAllDeliveries } from "@/redux/actions/deliveryAction";
import { getAllCart } from "@/redux/actions/cartAction";
import { createOrder } from "@/redux/actions/orderAction";
import Link from "next/link";
import Footer from "@/components/Footer";
import HeaderTop from "@/components/HeaderTop";
import HeaderMain from "@/components/HeaderMain";

interface DeliveryAddress {
  id: number;
  full_name: string;
  phone_number: string;
  billing_address_line1: string;
  address_line2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  is_default: boolean;
}
interface CartType {
  overall_total?: number;
  data?: {
    product: {
      id: number;
      name: string;
      price: number;
      gallery: [{ image: string }];
      description: string;
    };
    quantity: number;
    id: number;
    item_total: number;
  }[];
}
const SelectAddressPage = () => {
  const { data } = useSession();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(
    null,
  );
  const [isProcessing, setIsProcessing] = useState(false);

  const { allDeliveries } = useSelector((state: RootState) => state.delivery);
  const { carts } = useSelector((state: RootState) => state.cart.allCarts);

  const cartDetails = carts as CartType;

  const { loading, error } = allDeliveries as {
    loading: boolean;
    error: string | null;
    deliveries: DeliveryAddress[] | null;
  };

  const deliveryAddresses: DeliveryAddress[] = allDeliveries?.deliveries || [];

  useEffect(() => {
    if (data?.user?.accessToken) {
      dispatch(getAllDeliveries(data.user.accessToken));
      dispatch(getAllCart(data.user.accessToken));
    }
  }, [dispatch, data]);

  useEffect(() => {
    if (deliveryAddresses.length > 0) {
      // Auto-select default address if available
      const defaultAddress = deliveryAddresses.find((addr) => addr.is_default);
      if (defaultAddress) {
        setSelectedAddressId(defaultAddress.id);
      } else if (deliveryAddresses.length === 1) {
        setSelectedAddressId(deliveryAddresses[0].id);
      }
    }
  }, [deliveryAddresses]);

  const handleContinueCheckout = async () => {
    if (!selectedAddressId) return;

    setIsProcessing(true);
    try {
      // Ensure the user explicitly clicks the "Continue to Payment" button
      dispatch(createOrder(data?.user?.accessToken, router, selectedAddressId));
    } catch (error) {
      console.error("Error proceeding with checkout:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--background)] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto animate-pulse">
          <div className="h-9 bg-gray-200 rounded w-1/3 mb-3" />
          <div className="h-4 bg-gray-100 rounded w-2/3 mb-8" />
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="space-y-4 w-full lg:w-1/2">
              {[...Array(2)].map((_, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm"
                >
                  <div className="h-6 bg-gray-200 rounded w-1/4 mb-3" />
                  <div className="h-4 bg-gray-100 rounded w-1/3 mb-2" />
                  <div className="h-4 bg-gray-100 rounded w-3/4" />
                </div>
              ))}
            </div>
            <div className="w-full lg:w-1/2">
              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm h-64" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-[var(--background)] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-red-500 mb-4">
            <svg
              className="w-16 h-16 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Error Loading Addresses
          </h2>
          <p className="text-gray-500 mb-6">{error}</p>
          <button
            onClick={() => dispatch(getAllDeliveries(data?.user?.accessToken))}
            className="bg-black text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <HeaderTop />
      <HeaderMain solid />
      <div className="min-h-screen bg-[var(--background)] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {deliveryAddresses.length === 0 ? (
            <div className="flex items-center justify-center py-24">
              <div className="flex flex-col items-center text-center max-w-sm">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                  <svg
                    className="w-9 h-9 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  No Delivery Address Found
                </h2>
                <p className="text-gray-500 mb-8">
                  Add a delivery address to continue.
                </p>
                <Link
                  href="/checkout/add-address?from=%2Fcheckout%2Fselect-address"
                  className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
                >
                  Add Address
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="mb-8">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                  Select Delivery Address
                </h1>
                <p className="text-gray-500 text-sm mt-1">
                  Choose where you want your order delivered.
                </p>
              </div>

              <div className="flex flex-col lg:flex-row gap-8">
                {/* Addresses */}
                <div className="w-full lg:w-3/5 space-y-4">
                  {deliveryAddresses.map((address) => (
                    <div
                      key={address.id}
                      className={`relative bg-white rounded-2xl p-6 cursor-pointer transition-all duration-200 border shadow-sm ${
                        selectedAddressId === address.id
                          ? "border-black ring-1 ring-black"
                          : "border-gray-100 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedAddressId(address.id)}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="address"
                          value={address.id}
                          checked={selectedAddressId === address.id}
                          onChange={() => setSelectedAddressId(address.id)}
                          className="mt-1 h-4 w-4 accent-black border-gray-300"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                            <h3 className="text-base font-semibold text-gray-900">
                              {address.full_name}
                            </h3>
                            {address.is_default && (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-900 text-white">
                                Default
                              </span>
                            )}
                          </div>
                          <p className="text-gray-500 text-sm mb-1.5">
                            {address.phone_number}
                          </p>
                          <p className="text-gray-600 text-sm leading-relaxed">
                            {address.billing_address_line1}, {address.city},{" "}
                            {address.state} {address.postal_code},{" "}
                            {address.country}
                            {address.address_line2
                              ? ` (${address.address_line2})`
                              : ""}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}

                  <Link
                    href="/checkout/add-address?from=%2Fcheckout%2Fselect-address"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-700 hover:text-black transition mt-2"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      />
                    </svg>
                    Add New Address
                  </Link>
                </div>

                {/* Order Summary */}
                <div className="w-full lg:w-2/5">
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 lg:sticky lg:top-24">
                    <h2 className="text-lg font-bold text-gray-900 mb-5">
                      Order Summary
                    </h2>
                    <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
                      {cartDetails?.data?.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={
                                item.product.gallery?.[0]?.image ||
                                "/placeholder.png"
                              }
                              alt={item.product.name}
                              width={56}
                              height={56}
                              className="w-14 h-14 object-cover rounded-xl bg-gray-50 flex-shrink-0"
                            />
                            <div className="min-w-0">
                              <h3 className="text-sm font-semibold text-gray-900 truncate">
                                {item.product.name}
                              </h3>
                              <p className="text-gray-500 text-xs">
                                Qty: {item.quantity}
                              </p>
                            </div>
                          </div>
                          <p className="text-sm font-semibold text-gray-900 whitespace-nowrap">
                            Rs. {item.product.price}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Total */}
                    <div className="border-t border-gray-100 mt-5 pt-4 flex justify-between items-center">
                      <span className="font-bold text-gray-900 text-base">
                        Total
                      </span>
                      <span className="font-extrabold text-xl text-gray-900">
                        Rs. {cartDetails?.overall_total || 0}
                      </span>
                    </div>

                    {/* Actions */}
                    <button
                      onClick={() => handleContinueCheckout()}
                      disabled={!selectedAddressId || isProcessing}
                      className="w-full bg-black text-white font-semibold py-3.5 mt-6 rounded-xl hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isProcessing ? (
                        <>
                          <svg
                            className="animate-spin w-4 h-4"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <circle
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                              className="opacity-25"
                            />
                            <path
                              d="m12 2a10 10 0 0 1 10 10"
                              stroke="currentColor"
                              strokeWidth="4"
                              className="opacity-75"
                            />
                          </svg>
                          Processing...
                        </>
                      ) : (
                        <>
                          Continue to Payment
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
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => router.back()}
                      className="w-full mt-3 px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition"
                    >
                      Back to Cart
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SelectAddressPage;
