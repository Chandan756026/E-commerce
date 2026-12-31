import Footer from "@/components/Footer";
import HeaderMain from "@/components/HeaderMain";
import HeaderTop from "@/components/HeaderTop";
import Wishlist from "@/components/Wishlist";
import React from "react";

const Page = () => {
  return (
    <>
      <HeaderTop />
      <HeaderMain solid />
      {/* <Navbar /> */}
      <Wishlist />
      <Footer />
    </>
  );
};

export default Page;
