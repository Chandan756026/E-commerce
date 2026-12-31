"use client";

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSession } from "next-auth/react";
import { AppDispatch, RootState } from "@/redux/store";
import { getAllOrder } from "@/redux/actions/orderAction";
import { format } from "date-fns";
import axios from "axios";
import axiosInstance from "@/utils/axiosInstance";
import { BASE_URL } from "@/utils/api";
// import { motion } from "framer-motion";
// import AnimationWrapper from "./animations/AnimationWrapper";
// import StaggerAnimation from "./animations/StaggerAnimation";

interface OrderItem {
  id: string;
  product_name: string;
  description: string;
  price: number;
  image_url?: string | null;
  image?: string | null;
  product_sku: number;
  product_image_url?: string | null;
  product?: {
    name?: string;
    image?: string | null;
    image_url?: string | null;
    gallery?: { image?: string | null }[];
  };
  variant?: {
    images?: { image?: string | null }[];
  };
  line_total: number;
  quantity: number;
}

interface Order {
  id: string;
  user: string;
  items: OrderItem[];
  total_amount: number;
  status: string;
  order_date: string;
  shippingAddress?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  paymentMethod?: string;
  paymentStatus?: string;
}

interface ReturnModal {
  orderId: string;
  reason: string;
  customerNote: string;
  loading: boolean;
  error: string | null;
  success: boolean;
}

interface CancelReason {
  id: number;
  reason?: string;
  name?: string;
  label?: string;
  title?: string;
}

interface CancelModal {
  orderId: string;
  reasonId: number | null;
  customerNote: string;
  loading: boolean;
  error: string | null;
  success: boolean;
}

const RETURN_REASONS = [
  "Damaged product",
  "Wrong item received",
  "Product not as described",
  "Changed my mind",
  "Defective product",
  "Other",
];

const ORDER_IMAGE_FALLBACK = "/logo.png";

const getOrderItemImage = (item: OrderItem) =>
  item.image_url ||
  item.product_image_url ||
  item.image ||
  item.variant?.images?.[0]?.image ||
  item.product?.gallery?.[0]?.image ||
  item.product?.image_url ||
  item.product?.image ||
  ORDER_IMAGE_FALLBACK;

const MyOrders: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { data } = useSession();
  const { orders, loading, error } = useSelector(
    (state: RootState) => state.order.allOrders,
  );

  const [returnModal, setReturnModal] = useState<ReturnModal | null>(null);
  const [downloadingInvoice, setDownloadingInvoice] = useState<Set<string>>(
    new Set(),
  );
  const [cancelModal, setCancelModal] = useState<CancelModal | null>(null);
  const [cancelReasons, setCancelReasons] = useState<CancelReason[]>([]);
  const [reasonsLoading, setReasonsLoading] = useState(false);

  const reasonLabel = (r: CancelReason) =>
    r.reason || r.name || r.label || r.title || `Reason ${r.id}`;

  const openCancelModal = (orderId: string) => {
    setCancelModal({
      orderId,
      reasonId: null,
      customerNote: "",
      loading: false,
      error: null,
      success: false,
    });
    // Fetch reasons once
    if (cancelReasons.length === 0) {
      setReasonsLoading(true);
      axiosInstance
        .get(`${BASE_URL}order/cancel-reasons/`, {
          headers: { Authorization: `Bearer ${data?.user?.accessToken}` },
        })
        .then((res) => {
          const list = Array.isArray(res.data)
            ? res.data
            : (res.data?.results ?? []);
          setCancelReasons(list);
        })
        .catch(() => setCancelReasons([]))
        .finally(() => setReasonsLoading(false));
    }
  };

  const closeCancelModal = () => setCancelModal(null);

  const handleCancelSubmit = async () => {
    if (!cancelModal || cancelModal.reasonId == null) return;
    setCancelModal((prev) => prev && { ...prev, loading: true, error: null });
    try {
      await axiosInstance.post(
        `${BASE_URL}order/${cancelModal.orderId}/cancel-request/`,
        {
          reason_id: cancelModal.reasonId,
          customer_note: cancelModal.customerNote,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data?.user?.accessToken}`,
          },
        },
      );
      setCancelModal(
        (prev) => prev && { ...prev, loading: false, success: true },
      );
      dispatch(getAllOrder(data?.user?.accessToken));
    } catch (err: unknown) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.detail ||
          err.response?.data?.msg ||
          "Failed to submit cancellation. Please try again."
        : "Failed to submit cancellation. Please try again.";
      setCancelModal(
        (prev) => prev && { ...prev, loading: false, error: message },
      );
    }
  };

  const downloadInvoice = async (orderId: string) => {
    setDownloadingInvoice((prev) => new Set(prev).add(orderId));
    try {
      const response = await axiosInstance.get(
        `${BASE_URL}order/orders/${orderId}/invoice/`,
        {
          headers: { Authorization: `Bearer ${data?.user?.accessToken}` },
          responseType: "blob",
        },
      );
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `invoice-${orderId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      alert("Failed to download invoice. Please try again.");
    } finally {
      setDownloadingInvoice((prev) => {
        const next = new Set(prev);
        next.delete(orderId);
        return next;
      });
    }
  };

  const ordersList = orders;

  useEffect(() => {
    dispatch(getAllOrder(data?.user?.accessToken));
  }, [dispatch, data]);

  const openReturnModal = (orderId: string) => {
    setReturnModal({
      orderId,
      reason: RETURN_REASONS[0],
      customerNote: "",
      loading: false,
      error: null,
      success: false,
    });
  };

  const closeReturnModal = () => setReturnModal(null);

  const handleReturnSubmit = async () => {
    if (!returnModal) return;
    setReturnModal((prev) => prev && { ...prev, loading: true, error: null });
    try {
      await axiosInstance.post(
        `${BASE_URL}order/orders/${returnModal.orderId}/create-return/`,
        { reason: returnModal.reason, customer_note: returnModal.customerNote },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data?.user?.accessToken}`,
          },
        },
      );
      setReturnModal(
        (prev) => prev && { ...prev, loading: false, success: true },
      );
    } catch (err: unknown) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.detail ||
          err.response?.data?.msg ||
          "Return request failed."
        : "Return request failed.";
      setReturnModal(
        (prev) => prev && { ...prev, loading: false, error: message },
      );
    }
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "processing":
        return "bg-blue-100 text-blue-800";
      case "shipped":
        return "bg-purple-100 text-purple-800";
      case "delivered":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), "MMM dd, yyyy");
    } catch {
      return "Invalid date";
    }
  };

  if (!data) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Please log in to view your orders
          </h2>
          <p className="text-gray-600">
            You need to be logged in to access your order history.
          </p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 mt-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Orders</h1>
        <p className="text-gray-600">Track and manage your order history</p>
      </div>

      {ordersList.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <svg
              className="w-12 h-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No orders yet
          </h3>
          <p className="text-gray-600 mb-6">
            When you place orders, they will appear here.
          </p>
          <a
            href="/products"
            className="inline-flex items-center px-6 py-3 text-base font-semibold rounded-xl text-white bg-black hover:bg-gray-800 transition-colors"
          >
            Start Shopping
          </a>
        </div>
      ) : (
        <div className="space-y-6">
          {ordersList.map((order: Order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
            >
              {/* Order Header */}
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div className="mb-2 sm:mb-0">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Order #{order.id}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Placed on {formatDate(order.order_date || "")}
                    </p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                        order.status,
                      )}`}
                    >
                      {order.status.charAt(0).toUpperCase() +
                        order.status.slice(1)}
                    </span>
                    <span className="text-lg font-bold text-gray-900">
                      Rs. {order.total_amount}
                    </span>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="px-6 py-4">
                <div className="space-y-4">
                  {order.items?.map((item: OrderItem) => (
                    <div
                      key={item.id}
                      className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl"
                    >
                      <div className="flex-shrink-0">
                        <img
                          src={getOrderItemImage(item)}
                          alt={item.product_name || item.product?.name || "Product"}
                          width={80}
                          height={80}
                          className="rounded-xl object-cover w-20 h-20"
                          onError={(event) => {
                            event.currentTarget.src = ORDER_IMAGE_FALLBACK;
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-900 truncate">
                          {item.product_name}
                        </h4>
                        {/* <p className="text-sm text-gray-600 mt-1">
                          {item.product_description}
                        </p> */}
                        <div className="flex items-center mt-2 space-x-4">
                          <span className="text-sm text-gray-600">
                            Quantity: {item.quantity}
                          </span>
                          <span className="text-sm font-medium text-gray-900">
                            Rs. {item.price}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Shipping Address */}
                {order.shippingAddress && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">
                      Shipping Address
                    </h4>
                    <div className="text-sm text-gray-600">
                      <p>{order.shippingAddress.street}</p>
                      <p>
                        {order.shippingAddress.city},{" "}
                        {order.shippingAddress.state}{" "}
                        {order.shippingAddress.zipCode}
                      </p>
                      <p>{order.shippingAddress.country}</p>
                    </div>
                  </div>
                )}

                {/* Payment Information */}
                <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm">
                  {order.paymentMethod && (
                    <span className="text-gray-600">
                      Payment: {order.paymentMethod}
                    </span>
                  )}
                  {order.paymentStatus && (
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        order.paymentStatus.toLowerCase() === "paid"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {order.paymentStatus}
                    </span>
                  )}
                </div>
              </div>

              {/* Order Actions */}
              <div className="bg-gray-50 px-6 py-3 border-t border-gray-100">
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => downloadInvoice(order.id)}
                    disabled={downloadingInvoice.has(order.id)}
                    className="text-sm text-gray-900 hover:text-black font-medium disabled:opacity-50 flex items-center space-x-1"
                  >
                    {downloadingInvoice.has(order.id) ? (
                      <>
                        <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-gray-900" />
                        <span>Downloading...</span>
                      </>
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
                            strokeWidth={2}
                            d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"
                          />
                        </svg>
                        <span>Download Invoice</span>
                      </>
                    )}
                  </button>
                  {order.status.toLowerCase() === "delivered" && (
                    <button className="text-sm text-green-600 hover:text-green-800 font-medium">
                      Reorder
                    </button>
                  )}
                  {/* {["pending", "processing"].includes(
                    order.status.toLowerCase()
                  ) && ( */}
                  <button
                    onClick={() => openCancelModal(order.id)}
                    className="text-sm text-red-600 hover:text-red-800 font-medium"
                  >
                    Cancel Order
                  </button>
                  {/* )} */}
                  {order.status.toLowerCase() === "delivered" && (
                    <button
                      onClick={() => openReturnModal(order.id)}
                      className="text-sm text-orange-600 hover:text-orange-800 font-medium"
                    >
                      Return Order
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Return Order Modal */}
      {returnModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4 p-6">
            {returnModal.success ? (
              <div className="text-center py-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  Return Requested
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Your return request has been submitted successfully.
                </p>
                <button
                  onClick={closeReturnModal}
                  className="px-4 py-2 bg-gray-900 text-white rounded-md text-sm font-medium hover:bg-gray-700"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Return Order #{returnModal.orderId}
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Reason
                    </label>
                    <select
                      value={returnModal.reason}
                      onChange={(e) =>
                        setReturnModal(
                          (prev) => prev && { ...prev, reason: e.target.value },
                        )
                      }
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      {RETURN_REASONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Additional Notes
                    </label>
                    <textarea
                      value={returnModal.customerNote}
                      onChange={(e) =>
                        setReturnModal(
                          (prev) =>
                            prev && { ...prev, customerNote: e.target.value },
                        )
                      }
                      rows={3}
                      placeholder="Describe the issue..."
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                    />
                  </div>
                  {returnModal.error && (
                    <p className="text-sm text-red-600">{returnModal.error}</p>
                  )}
                </div>
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    onClick={closeReturnModal}
                    disabled={returnModal.loading}
                    className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleReturnSubmit}
                    disabled={returnModal.loading}
                    className="px-4 py-2 bg-orange-600 text-white rounded-md text-sm font-medium hover:bg-orange-700 disabled:opacity-50 flex items-center space-x-2"
                  >
                    {returnModal.loading && (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                    )}
                    <span>
                      {returnModal.loading ? "Submitting..." : "Submit Return"}
                    </span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Cancel Order Modal */}
      {cancelModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
          onClick={(e) => {
            if (e.target === e.currentTarget && !cancelModal.loading)
              closeCancelModal();
          }}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
            role="dialog"
            aria-modal="true"
          >
            {cancelModal.success ? (
              <div className="text-center py-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  Cancellation Requested
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Your cancellation request has been submitted.
                </p>
                <button
                  onClick={closeCancelModal}
                  className="px-4 py-2 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-700"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Cancel Order #{cancelModal.orderId}
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Reason
                    </label>
                    {reasonsLoading ? (
                      <div className="flex items-center gap-2 text-sm text-gray-500 py-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-500" />
                        Loading reasons...
                      </div>
                    ) : cancelReasons.length === 0 ? (
                      <p className="text-sm text-amber-600">
                        Could not load cancellation reasons. Please try again.
                      </p>
                    ) : (
                      <select
                        value={cancelModal.reasonId ?? ""}
                        onChange={(e) =>
                          setCancelModal(
                            (prev) =>
                              prev && {
                                ...prev,
                                reasonId: e.target.value
                                  ? Number(e.target.value)
                                  : null,
                              },
                          )
                        }
                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                      >
                        <option value="">Select a reason</option>
                        {cancelReasons.map((r) => (
                          <option key={r.id} value={r.id}>
                            {reasonLabel(r)}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Additional Notes
                    </label>
                    <textarea
                      value={cancelModal.customerNote}
                      onChange={(e) =>
                        setCancelModal(
                          (prev) =>
                            prev && { ...prev, customerNote: e.target.value },
                        )
                      }
                      rows={3}
                      placeholder="Tell us more (optional)..."
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black resize-none"
                    />
                  </div>
                  {cancelModal.error && (
                    <p className="text-sm text-red-600">{cancelModal.error}</p>
                  )}
                </div>
                <div className="flex justify-end gap-3 mt-6">
                  <button
                    onClick={closeCancelModal}
                    disabled={cancelModal.loading}
                    className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                  >
                    Keep Order
                  </button>
                  <button
                    onClick={handleCancelSubmit}
                    disabled={
                      cancelModal.loading || cancelModal.reasonId == null
                    }
                    className="px-4 py-2.5 bg-red-500 text-white rounded-xl text-sm font-medium hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {cancelModal.loading && (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                    )}
                    {cancelModal.loading
                      ? "Submitting..."
                      : "Confirm Cancellation"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MyOrders;
