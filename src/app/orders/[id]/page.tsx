"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useSession } from "next-auth/react";
import { AppDispatch, RootState } from "@/redux/store";
import { getAllOrder } from "@/redux/actions/orderAction";
import OrderDetail from "@/components/OrderDetail";
import Link from "next/link";

interface OrderItem {
  _id: string;
  product: {
    _id: string;
    name: string;
    description: string;
    price: number;
    image: string;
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

const OrderPage: React.FC = () => {
  const params = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const { data: session } = useSession();
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);

  const { orders, loading, error } = useSelector(
    (state: RootState) => state.order.allOrders
  );

  const orderId = params.id as string;

  useEffect(() => {
    if (session?.accessToken && orders.length === 0) {
      dispatch(getAllOrder(session.accessToken));
    }
  }, [dispatch, session, orders.length]);

  useEffect(() => {
    if (orders.length > 0 && orderId) {
      const order = orders.find((order: Order) => order._id === orderId);
      setCurrentOrder(order || null);
    }
  }, [orders, orderId]);

  if (!session) {
    return (
      <div className="min-h-screen bg-[var(--background)] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Please log in to view your order
          </h2>
          <p className="text-gray-600 mb-6">
            You need to be logged in to access your order details.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--background)] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[var(--background)] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <Link
            href="/orders"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
          >
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  if (!currentOrder) {
    return (
      <div className="min-h-screen bg-[var(--background)] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Order not found
          </h2>
          <p className="text-gray-600 mb-6">
            The order you&apos;re looking for doesn&apos;t exist or you
            don&apos;t have permission to view it.
          </p>
          <Link
            href="/orders"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
          >
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background)] py-8">
      <div className="container mx-auto px-4">
        <OrderDetail
          order={currentOrder}
          onClose={() => window.history.back()}
        />
      </div>
    </div>
  );
};

export default OrderPage;
