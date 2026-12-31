import PageTransition from "@/components/animations/PageTransition";
import Cart from "@/components/Cart";
import Footer from "@/components/Footer";
import HeaderMain from "@/components/HeaderMain";
import HeaderTop from "@/components/HeaderTop";
import React from "react";

const Page = () => {
  return (
    <>
      <HeaderTop />
      <HeaderMain solid />
      <PageTransition className="min-h-screen">
        <Cart />
      </PageTransition>
      <Footer />
    </>
  );
};

export default Page;
