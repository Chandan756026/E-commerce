import Footer from "@/components/Footer";
import HeaderMain from "@/components/HeaderMain";
import HeaderTop from "@/components/HeaderTop";
import MyOrders from "@/components/MyOrders";
import PageTransition from "@/components/animations/PageTransition";
import React from "react";

const OrdersPage = () => {
  return (
    <>
      <HeaderTop />
      <HeaderMain solid />
      <PageTransition className="min-h-screen bg-[var(--background)]">
        <MyOrders />
      </PageTransition>
      <Footer />
    </>
  );
};

export default OrdersPage;
