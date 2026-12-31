"use client";
import { useEffect, useState } from "react";

import { useSession } from "next-auth/react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import {
  getAllDeliveries,
  deleteDelivery,
} from "@/redux/actions/deliveryAction";

import Link from "next/link";
import { FiTrash2 } from "react-icons/fi";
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

const SelectAddressPage = () => {
  const { data } = useSession();

  const dispatch = useDispatch<AppDispatch>();
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(
    null,
  );
  const [deleteTargetId, setDeleteTargetId] = useState<number | null>(null);
  const [deleteError, setDeleteError] = useState("");

  const { allDeliveries } = useSelector((state: RootState) => state.delivery);
  const { loading, error } = allDeliveries as {
    loading: boolean;
    error: string | null;
    deliveries: DeliveryAddress[] | null;
  };

  const deliveryAddresses: DeliveryAddress[] = allDeliveries?.deliveries || [];

  useEffect(() => {
    if (data?.user?.accessToken) {
      dispatch(getAllDeliveries(data.user.accessToken));
    }
  }, [dispatch, data]);

  useEffect(() => {
    if (deliveryAddresses.length > 0) {
      const defaultAddress = deliveryAddresses.find((addr) => addr.is_default);
      if (defaultAddress) {
        setSelectedAddressId(defaultAddress.id);
      } else if (deliveryAddresses.length === 1) {
        setSelectedAddressId(deliveryAddresses[0].id);
      }
    }
  }, [deliveryAddresses]);

  const handleDeleteAddress = async (addressId: number) => {
    if (!data?.user?.accessToken) return;
    setDeleteError("");
    try {
      await dispatch(deleteDelivery(data.user.accessToken, addressId));
      dispatch(getAllDeliveries(data.user.accessToken));
    } catch {
      setDeleteError("Failed to delete the address. Please try again.");
    } finally {
      setDeleteTargetId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--background)] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto animate-pulse">
          <div className="h-9 bg-gray-200 rounded w-1/3 mb-3" />
          <div className="h-4 bg-gray-100 rounded w-2/3 mb-8" />
          <div className="space-y-4">
            {[...Array(3)].map((_, index) => (
              <div
                key={index}
                className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm"
              >
                <div className="h-6 bg-gray-200 rounded w-1/4 mb-3" />
                <div className="h-4 bg-gray-100 rounded w-1/3 mb-2" />
                <div className="space-y-1.5">
                  <div className="h-4 bg-gray-100 rounded w-3/4" />
                  <div className="h-4 bg-gray-100 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[var(--background)] flex items-center justify-center px-4">
        <div className="text-center">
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

  if (deliveryAddresses.length === 0) {
    return (
      <>
        <HeaderTop />
        <HeaderMain solid />
        <div className="min-h-screen bg-[var(--background)] flex items-center justify-center px-4 pt-20">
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
              No Addresses Yet
            </h2>
            <p className="text-gray-500 mb-8">
              Add a delivery address to get started.
            </p>
            <Link
              href="/checkout/add-address?from=%2Fcheckout%2Fmy-address"
              className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
            >
              Add Address
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <HeaderTop />
      <HeaderMain solid />

      {/* Delete Confirmation Modal */}
      {deleteTargetId !== null && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDeleteTargetId(null);
          }}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl p-7 w-full max-w-sm mx-4"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-center w-12 h-12 bg-red-50 rounded-full mb-4 mx-auto">
              <FiTrash2 className="w-6 h-6 text-red-500" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 mb-1 text-center">
              Delete Address
            </h2>
            <p className="text-gray-500 text-sm mb-6 text-center">
              This address will be permanently removed. This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteTargetId(null)}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteAddress(deleteTargetId)}
                className="flex-1 px-4 py-2.5 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="min-h-screen bg-[var(--background)] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                Manage Addresses
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                {deliveryAddresses.length}{" "}
                {deliveryAddresses.length === 1 ? "address" : "addresses"} saved
              </p>
            </div>
            <Link
              href="/checkout/add-address?from=%2Fcheckout%2Fmy-address"
              className="inline-flex items-center gap-1.5 bg-black text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-800 transition whitespace-nowrap"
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
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              Add New
            </Link>
          </div>

          {deleteError && (
            <p className="mb-5 text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
              {deleteError}
            </p>
          )}

          <div className="space-y-4">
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
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 min-w-0">
                    <input
                      type="radio"
                      name="address"
                      value={address.id}
                      checked={selectedAddressId === address.id}
                      onChange={() => setSelectedAddressId(address.id)}
                      className="mt-1 h-4 w-4 accent-black border-gray-300"
                      aria-label={`Select address for ${address.full_name}`}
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
                      <div className="text-gray-600 text-sm leading-relaxed">
                        <p>{address.billing_address_line1}</p>
                        {address.address_line2 && (
                          <p>{address.address_line2}</p>
                        )}
                        <p>
                          {address.city}, {address.state} {address.postal_code}
                        </p>
                        <p>{address.country}</p>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setDeleteTargetId(address.id);
                    }}
                    className="text-gray-400 hover:text-red-600 transition-colors p-2 -m-1 rounded-lg hover:bg-red-50"
                    aria-label={`Delete address for ${address.full_name}`}
                  >
                    <FiTrash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SelectAddressPage;
