"use client";

import { getAllCart, getCartWishlistCount } from "@/redux/actions/cartAction";
import { resetCartState } from "@/redux/slices/cartSlices";
import { AppDispatch } from "@/redux/store";
import { clearGuestId, GUEST_ID_STORAGE_KEY } from "@/utils/guestId";
import { useSession } from "next-auth/react";
import { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";

const CartAuthSync = () => {
  const { data, status } = useSession();
  const dispatch = useDispatch<AppDispatch>();
  const syncedToken = useRef<string | null>(null);

  useEffect(() => {
    if (status === "loading") return;

    const token = data?.user?.accessToken;
    if (!token) {
      syncedToken.current = null;
      return;
    }

    if (syncedToken.current === token) return;
    syncedToken.current = token;

    const hadGuestCart = Boolean(
      window.sessionStorage.getItem(GUEST_ID_STORAGE_KEY),
    );
    clearGuestId();

    if (!hadGuestCart) return;

    dispatch(resetCartState());
    dispatch(getAllCart(token));
    dispatch(getCartWishlistCount(token));
  }, [data?.user?.accessToken, dispatch, status]);

  return null;
};

export default CartAuthSync;
