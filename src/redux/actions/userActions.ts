/* eslint-disable @typescript-eslint/no-explicit-any */
import axiosInstance from "@/utils/axiosInstance";
import { BASE_URL } from "@/utils/api";
import {
  getphoneVerifyFailure,
  getphoneVerifyRequest,
  getphoneVerifySuccess,
  sendOTPFailure,
  sendOTPRequest,
  sendOTPSuccess,
  verifyOTPFailure,
  verifyOTPRequest,
  verifyOTPSuccess,
} from "../slices/userSlices";

interface Config {
  headers: {
    "Content-Type": string;
    Authorization: string;
  };
}

// interface ProductData {
//     results: any; // Replace `any` with the actual type of the product data if known
// }

// interface ErrorResponse {
//     response: {
//         data: {
//             msg: string;
//         };
//     };
// }

export const checkPhoneVerification =
  (token: string | null | undefined) =>
  async (dispatch: any): Promise<void> => {
    dispatch(getphoneVerifyRequest());
    try {
      const config: Config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      };
      const { data } = await axiosInstance.get(
        `${BASE_URL}auth/phone/verification-status/`,
        config
      );
      dispatch(getphoneVerifySuccess(data));
    } catch (error: any) {
      // console.log(error);

      // const errorResponse: ErrorResponse = error;
      dispatch(getphoneVerifyFailure(error.response.data.msg));
    }
  };

export const sendOtp =
  (token: string | null | undefined, phoneNumber: string) =>
  async (dispatch: any): Promise<void> => {
    dispatch(sendOTPRequest());
    try {
      const config: Config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      };
      const { data } = await axiosInstance.post(
        `${BASE_URL}auth/phone/send-otp/`,
        { phone_number: phoneNumber },
        config
      );
      dispatch(sendOTPSuccess(data.message));
    } catch (error: any) {
      // console.log(error);

      // const errorResponse: ErrorResponse = error;
      dispatch(
        sendOTPFailure(error.response.data.msg || error.response.data.message)
      );
    }
  };

export const verifyOtp =
  (token: string | null | undefined, otp: string) =>
  async (dispatch: any): Promise<void> => {
    dispatch(verifyOTPRequest());
    try {
      const config: Config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      };
      const { data } = await axiosInstance.post(
        `${BASE_URL}auth/phone/verify-otp/`,
        { otp },
        config
      );
      dispatch(verifyOTPSuccess(data.message));
    } catch (error: any) {
      // console.log(error);

      // const errorResponse: ErrorResponse = error;
      dispatch(verifyOTPFailure(error.response.data.msg));
    }
  };
