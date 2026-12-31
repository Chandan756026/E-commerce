/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { RootState } from "@/redux/store";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";

export default function Page() {
  const { data } = useSession();
  const router = useRouter();
  const token = data?.user?.accessToken;
  const { createOrder } = useSelector((state: RootState) => state.order);
  const { order } = createOrder as {
    order: {
      razorpay_order_id: string;
      key: string;
      user_email: string;
      amount: number;
    } | null;
  };
  const rzpRef = useRef<any>(null);

  const handlePayment = async () => {
    const razorpayOrderId = order?.razorpay_order_id; // Replace with dynamic/order API
    const keyId = order?.key;
    const amount = order?.amount;
    const email = order?.user_email;

    const options: any = {
      key: keyId,
      amount: amount,
      currency: "INR",
      name: "The Urban Casual",
      description: "Order Payment",
      order_id: razorpayOrderId,
      handler: function (response: any) {
        void response;

        // Close the Razorpay modal
        if (rzpRef.current) {
          rzpRef.current.close?.();
        }

        // Add a small delay before redirecting to ensure modal closes
        setTimeout(() => {
          router.push("/orders");
        }, 500);
      },
      modal: {
        ondismiss: function () {
          router.push("/cart");
        },
      },
      prefill: {
        email: email,
      },
      theme: {
        color: "#3399cc",
      },
    };

    rzpRef.current = new (window as any).Razorpay(options);
    rzpRef.current.open();
  };

  // Load Razorpay script dynamically
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => {
      if (order && token) {
        handlePayment(); // Trigger payment automatically when the script is loaded
      }
    };
    document.body.appendChild(script);
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-xl mb-4">Simulate Razorpay Order Payment</h2>
      {/* <button
        onClick={handlePayment}
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded"
      >
        Pay Now
      </button> */}
    </div>
  );
}
