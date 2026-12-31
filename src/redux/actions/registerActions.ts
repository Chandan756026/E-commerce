/* eslint-disable @typescript-eslint/no-explicit-any */
import axiosInstance from "@/utils/axiosInstance";
import { BASE_URL } from "@/utils/api";
import { logCartMerge } from "@/utils/cartMerge";
import { clearGuestId, getOrCreateGuestId } from "@/utils/guestId";
import { getAllCart, getCartWishlistCount } from "./cartAction";
import { resetCartState } from "../slices/cartSlices";
import {
  sendLoginOTPFailure,
  sendLoginOTPRequest,
  sendLoginOTPSuccess,
  sendOTPFailure,
  sendOTPRequest,
  sendOTPSuccess,
  verifyOTPFailure,
  verifyOTPRequest,
  verifyOTPSuccess,
} from "../slices/registerSlices";

// interface Config {
//   headers: {
//     "Content-Type": string;
//     Authorization: string;
//   };
// }

export const sendOtp =
  (phoneNumber: string, firstName: string, lastName: string) =>
  async (dispatch: any): Promise<void> => {
    dispatch(sendOTPRequest());
    try {
      const { data } = await axiosInstance.post(`${BASE_URL}auth/register/phone/`, {
        phone_number: phoneNumber,
        first_name: firstName,
        last_name: lastName,
      });
      dispatch(sendOTPSuccess(data.message));
    } catch (error: any) {
      // console.log(error);

      // const errorResponse: ErrorResponse = error;
      dispatch(sendOTPFailure(error.response.data.msg));
    }
  };

export const verifyOtp =
  (phoneNumber: string, otp: string, router: any, signIn: any) =>
  async (dispatch: any): Promise<void> => {
    dispatch(verifyOTPRequest());
    try {
      const guestId = getOrCreateGuestId();
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (guestId) headers["X-Guest-ID"] = guestId;

      const { data } = await axiosInstance.post(
        `${BASE_URL}auth/register/phone/verify/`,
        {
          phone_number: phoneNumber,
          otp: otp,
          ...(guestId ? { guest_id: guestId } : {}),
        },
        { headers },
      );
      logCartMerge("auth/register/phone/verify/", data);
      dispatch(verifyOTPSuccess(data.message));

      const accessToken = data.access || data.accessToken;
      const refreshToken = data.refresh || data.refreshToken;

      clearGuestId();
      dispatch(resetCartState());
      if (accessToken) {
        dispatch(getAllCart(accessToken));
        dispatch(getCartWishlistCount(accessToken));
      }

      if (accessToken && refreshToken) {
        await signIn("token", { accessToken, refreshToken, redirect: false });
      }
      router.push("/");
    } catch (error: any) {
      // console.log(error);

      // const errorResponse: ErrorResponse = error;
      dispatch(verifyOTPFailure(error.response.data.msg));
    }
  };

export const sendLoginOtp =
  (phoneNumber: string) =>
  async (dispatch: any): Promise<void> => {
    dispatch(sendLoginOTPRequest());
    try {
      const { data } = await axiosInstance.post(
        `${BASE_URL}auth/login/phone/send-otp/`,
        {
          phone_number: phoneNumber,
          first_name: "",
          last_name: "",
        },
        { headers: { "Content-Type": "application/json" } },
      );
      dispatch(sendLoginOTPSuccess(data.message));
    } catch (error: any) {
      // console.log(error);

      // const errorResponse: ErrorResponse = error;
      dispatch(sendLoginOTPFailure(error.response.data.error));
    }
  };
