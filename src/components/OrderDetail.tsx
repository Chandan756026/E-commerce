"use client";

import React from "react";
import Link from "next/link";
import { format } from "date-fns";

interface OrderItem {
  _id: string;
  product: {
    _id: string;
    name: string;
    description: string;
    price: number;
    image?: string | null;
    image_url?: string | null;
    gallery?: { image?: string | null }[];
  };
  image_url?: string | null;
  image?: string | null;
  product_image_url?: string | null;
  variant?: {
    images?: { image?: string | null }[];
  };
  quantity: number;
  price: number;
}

interface Order {
  _id: string;
  user: string;
  items: OrderItem[];
  totalAmount: number;
  status: string;
  createdAt: string;
  updatedAt: string;
  shippingAddress?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  paymentMethod?: string;
  paymentStatus?: string;
  trackingNumber?: string;
}

interface OrderDetailProps {
  order: Order;
  onClose?: () => void;
}

const ORDER_IMAGE_FALLBACK = "/logo.png";

const getOrderItemImage = (item: OrderItem) =>
  item.image_url ||
  item.product_image_url ||
  item.image ||
  item.variant?.images?.[0]?.image ||
  item.product.gallery?.[0]?.image ||
  item.product.image_url ||
  item.product.image ||
  ORDER_IMAGE_FALLBACK;

const OrderDetail: React.FC<OrderDetailProps> = ({ order, onClose }) => {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "processing":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "shipped":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "delivered":
        return "bg-green-100 text-green-800 border-green-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), "MMMM dd, yyyy 'at' h:mm a");
    } catch {
      return "Invalid date";
    }
  };

  const getStatusSteps = (status: string) => {
    const steps = [
      { key: "pending", label: "Order Placed" },
      { key: "processing", label: "Processing" },
      { key: "shipped", label: "Shipped" },
      { key: "delivered", label: "Delivered" },
    ];

    const currentStepIndex = steps.findIndex(
      (step) => step.key === status.toLowerCase(),
    );

    return steps.map((step, index) => ({
      ...step,
      completed: index <= currentStepIndex,
      current: index === currentStepIndex,
    }));
  };

  const statusSteps =
    order.status !== "cancelled" ? getStatusSteps(order.status) : [];

  return (
    <div className="max-w-4xl mx-auto bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 pb-6 mb-6">
        {onClose && (
          <button
            onClick={onClose}
            className="mb-4 inline-flex items-center text-sm text-gray-600 hover:text-gray-900"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Orders
          </button>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Order #{order._id.slice(-8)}
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Placed on {formatDate(order.createdAt)}
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                order.status,
              )}`}
            >
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </span>
          </div>
        </div>
      </div>

      {/* Order Status Timeline */}
      {statusSteps.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Order Status
          </h2>
          <div className="flex items-center justify-between">
            {statusSteps.map((step, index) => (
              <div key={step.key} className="flex flex-col items-center flex-1">
                <div className="flex items-center w-full">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step.completed
                        ? "bg-green-500 text-white"
                        : step.current
                          ? "bg-blue-500 text-white"
                          : "bg-gray-200 text-gray-400"
                    }`}
                  >
                    {step.completed ? (
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    ) : (
                      <span className="text-xs font-medium">{index + 1}</span>
                    )}
                  </div>
                  {index < statusSteps.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 mx-2 ${
                        step.completed ? "bg-green-500" : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
                <span
                  className={`text-xs mt-2 ${
                    step.completed || step.current
                      ? "text-gray-900 font-medium"
                      : "text-gray-400"
                  }`}
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Order Items */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Order Items
        </h2>
        <div className="space-y-4">
          {order.items?.map((item: OrderItem) => (
            <div
              key={item._id}
              className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg"
            >
              <div className="flex-shrink-0">
                <img
                  src={getOrderItemImage(item)}
                  alt={item.product.name}
                  width={80}
                  height={80}
                  className="h-20 w-20 rounded-lg object-cover"
                  onError={(event) => {
                    event.currentTarget.src = ORDER_IMAGE_FALLBACK;
                  }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <Link
                  href={`/product/${item.product._id}`}
                  className="text-sm font-medium text-gray-900 hover:text-blue-600 truncate"
                >
                  {item.product.name}
                </Link>
                <p className="text-sm text-gray-600 mt-1">
                  {item.product.description}
                </p>
                <div className="flex items-center mt-2 space-x-4">
                  <span className="text-sm text-gray-600">
                    Quantity: {item.quantity}
                  </span>
                  <span className="text-sm font-medium text-gray-900">
                    ${item.price} each
                  </span>
                  <span className="text-sm font-medium text-gray-900">
                    Total: ${item.price * item.quantity}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Shipping Address */}
        {order.shippingAddress && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Shipping Address
            </h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-900">
                <p>{order.shippingAddress.street}</p>
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
                  {order.shippingAddress.zipCode}
                </p>
                <p>{order.shippingAddress.country}</p>
              </div>
            </div>
          </div>
        )}

        {/* Payment & Order Summary */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Payment & Summary
          </h3>
          <div className="bg-gray-50 p-4 rounded-lg space-y-2">
            {order.paymentMethod && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Payment Method:</span>
                <span className="text-gray-900">{order.paymentMethod}</span>
              </div>
            )}
            {order.paymentStatus && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Payment Status:</span>
                <span
                  className={`font-medium ${
                    order.paymentStatus.toLowerCase() === "paid"
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  {order.paymentStatus}
                </span>
              </div>
            )}
            {order.trackingNumber && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tracking Number:</span>
                <span className="text-gray-900 font-mono">
                  {order.trackingNumber}
                </span>
              </div>
            )}
            <div className="border-t border-gray-200 pt-2 mt-2">
              <div className="flex justify-between">
                <span className="text-base font-semibold text-gray-900">
                  Total:
                </span>
                <span className="text-base font-semibold text-gray-900">
                  ${order.totalAmount}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="border-t border-gray-200 pt-6">
        <div className="flex flex-col sm:flex-row gap-3">
          {order.status.toLowerCase() === "delivered" && (
            <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700">
              <svg
                className="w-4 h-4 mr-2"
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
              Reorder
            </button>
          )}
          {/* {["pending", "processing"].includes(order.status.toLowerCase()) && ( */}
          <button className="inline-flex items-center px-4 py-2 border border-red-300 rounded-md shadow-sm text-sm font-medium text-red-700 bg-white hover:bg-red-50">
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
            Cancel Order
          </button>
          {/* )} */}
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
              />
            </svg>
            Print Invoice
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
