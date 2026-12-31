"use client";

import { useEffect } from "react";
import { getOrCreateGuestId } from "@/utils/guestId";

const GuestIdInitializer = () => {
  useEffect(() => {
    getOrCreateGuestId();
  }, []);

  return null;
};

export default GuestIdInitializer;
