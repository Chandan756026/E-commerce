/* eslint-disable @typescript-eslint/no-explicit-any */
import axiosInstance from "@/utils/axiosInstance";

import { BASE_URL } from "@/utils/api";
import { getOrCreateGuestId } from "@/utils/guestId";
import {
  createCartFailure,
  createCartRequest,
  createCartSuccess,
  deleteCartFailure,
  deleteCartRequest,
  deleteCartSuccess,
  getAllCartsFailure,
  getAllCartsRequest,
  getAllCartsSuccess,
  updateCartFailure,
  updateCartRequest,
  updateCartSuccess,
  applyCouponFailure,
  applyCouponRequest,
  applyCouponSuccess,
  removeCouponFailure,
  removeCouponRequest,
  removeCouponSuccess,
} from "../slices/cartSlices";
import {
  getCountRequest,
  getCountSuccess,
  getCountFailure,
} from "../slices/countSlices";

interface Config {
  headers: Record<string, string>;
}

const getCartErrorMessage = (error: any, fallback: string) =>
  error.response?.data?.messages?.[0]?.message ||
  error.response?.data?.message ||
  error.response?.data?.msg ||
  error.response?.data?.detail ||
  fallback;

const buildCartHeaders = (token?: string | null) => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  } else {
    // Only send X-Guest-ID if user is NOT logged in (guest users)
    const guestId = getOrCreateGuestId();
    if (guestId) {
      headers["X-Guest-ID"] = guestId;
    }
  }

  return { headers } as Config;
};

export const getAllCart =
  (token: string | null | undefined) =>
  async (dispatch: any): Promise<void> => {
    dispatch(getAllCartsRequest());
    try {
      const { data } = await axiosInstance.get(
        `${BASE_URL}cart`,
        buildCartHeaders(token),
      );
      dispatch(getAllCartsSuccess(data.results));
    } catch (error: any) {
      // console.log(error);

      // const errorResponse: ErrorResponse = error;
      dispatch(getAllCartsFailure(error.response.data.msg));
    }
  };

export const getCartWishlistCount =
  (token: string | null | undefined) =>
  async (dispatch: any): Promise<void> => {
    dispatch(getCountRequest());
    try {
      const { data } = await axiosInstance.get(
        `${BASE_URL}cart/cart-wishlist-count/`,
        buildCartHeaders(token),
      );
      dispatch(getCountSuccess(data));
    } catch (error: any) {
      dispatch(
        getCountFailure(
          error?.response?.data?.msg || "Failed to load counts",
        ),
      );
    }
  };

export const addToCart =
  (token: string | null | undefined, variant_id: number, quantity: number) =>
  async (dispatch: any): Promise<void> => {
    dispatch(createCartRequest());
    // console.log(token, id);

    try {
      const { data } = await axiosInstance.post(
        `${BASE_URL}cart/add/`,
        { variant: variant_id, quantity: quantity },
        buildCartHeaders(token),
      );
      // console.log(data);
      dispatch(createCartSuccess(data));
    } catch (error: any) {
      // const errorResponse: ErrorResponse = error;
      dispatch(createCartFailure(error.response.data.messages[0].message));
    }
  };

export const deleteCart =
  (token: string | null | undefined, id: number) =>
  async (dispatch: any): Promise<void> => {
    dispatch(deleteCartRequest());
    try {
      const { data } = await axiosInstance.delete(
        `${BASE_URL}cart/${id}/remove/`,
        buildCartHeaders(token),
      );
      // console.log(data);
      dispatch(deleteCartSuccess(data));
    } catch (error: any) {
      // console.log(error);
      // const errorResponse: ErrorResponse = error;
      dispatch(deleteCartFailure(error.response.data.msg));
    }
  };

export const updateCartQuantity =
  (token: string | null | undefined, id: number, quantity: number) =>
  async (dispatch: any): Promise<void> => {
    dispatch(updateCartRequest());
    try {
      const { data } = await axiosInstance.put(
        `${BASE_URL}cart/${id}/update/`,
        { quantity },
        buildCartHeaders(token),
      );
      dispatch(updateCartSuccess(data));
    } catch (error: any) {
      dispatch(
        updateCartFailure(
          getCartErrorMessage(error, "Failed to update cart quantity"),
        ),
      );
    }
  };

export const applyCartCoupon =
  (token: string | null | undefined, code: string) =>
  async (dispatch: any): Promise<void> => {
    dispatch(applyCouponRequest());
    try {
      const { data } = await axiosInstance.post(
        `${BASE_URL}cart/apply-coupon`,
        { code },
        buildCartHeaders(token),
      );
      dispatch(applyCouponSuccess(data));
      dispatch(getAllCart(token));
    } catch (error: any) {
      dispatch(applyCouponFailure(getCartErrorMessage(error, "Invalid coupon")));
    }
  };

export const removeCartCoupon =
  (token: string | null | undefined) =>
  async (dispatch: any): Promise<void> => {
    dispatch(removeCouponRequest());
    try {
      const { data } = await axiosInstance.delete(
        `${BASE_URL}cart/remove-coupon`,
        buildCartHeaders(token),
      );
      dispatch(removeCouponSuccess(data));
      dispatch(getAllCart(token));
    } catch (error: any) {
      dispatch(
        removeCouponFailure(getCartErrorMessage(error, "Failed to remove coupon")),
      );
    }
  };

// export const getCartById = (id) => async (dispatch) => {
//   dispatch(getCartByIdRequest());
//   try {
//     const config = {
//       headers: {
//         "Content-Type": "application/json",
//       },
//     };
//     console.log(id);
//     const { data } = await axiosInstance.get(`${BASE_URL}brandkits/${id}`);
//     dispatch(getCartByIdSuccess(data.brandKit));
//   } catch (error) {
//     dispatch(getCartByIdFailure(error.response.data));
//   }
// };
