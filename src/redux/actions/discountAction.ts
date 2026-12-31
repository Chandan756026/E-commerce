/* eslint-disable @typescript-eslint/no-explicit-any */
import axiosInstance from "@/utils/axiosInstance";
import {
  getAllDiscountsRequest,
  getAllDiscountsSuccess,
  getAllDiscountsFailure,
  getDiscountDetailsRequest,
  getDiscountDetailsSuccess,
  getDiscountDetailsFailure,
  applyDiscountRequest,
  applyDiscountSuccess,
  applyDiscountFailure,
  validateDiscountRequest,
  validateDiscountSuccess,
  validateDiscountFailure,
} from "../slices/discountSlices";
import { BASE_URL } from "@/utils/api";

// Get all discounts
export const getAllDiscounts = () => async (dispatch: any): Promise<void> => {
  dispatch(getAllDiscountsRequest());
  try {
    const { data } = await axiosInstance.get(
      `${BASE_URL}discounts/?page=1&page_size=100`
    );
    dispatch(getAllDiscountsSuccess(data.results));
  } catch (error: any) {
    dispatch(getAllDiscountsFailure(error.response?.data?.msg || error.message));
  }
};

// Get discount by ID
export const getDiscountById = (id: any) => async (dispatch: any): Promise<void> => {
  dispatch(getDiscountDetailsRequest());
  try {
    const { data } = await axiosInstance.get(`${BASE_URL}discounts/${id}`);
    dispatch(getDiscountDetailsSuccess(data));
  } catch (error: any) {
    dispatch(getDiscountDetailsFailure(error.response?.data?.msg || error.message));
  }
};






// Apply discount to cart
export const applyDiscount = (discountCode: string, cartTotal: number, token?: string) => async (dispatch: any): Promise<void> => {
  dispatch(applyDiscountRequest());
  try {
    const config = {
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    };
    
    const { data } = await axiosInstance.post(
      `${BASE_URL}discounts/apply/`,
      { 
        code: discountCode,
        cart_total: cartTotal
      },
      config
    );
    dispatch(applyDiscountSuccess(data));
  } catch (error: any) {
    dispatch(applyDiscountFailure(error.response?.data?.msg || error.message));
  }
};

// Validate discount code
export const validateDiscount = (discountCode: string) => async (dispatch: any): Promise<void> => {
  dispatch(validateDiscountRequest());
  try {
    const { data } = await axiosInstance.get(
      `${BASE_URL}discounts/validate/${discountCode}/`
    );
    dispatch(validateDiscountSuccess(data));
  } catch (error: any) {
    dispatch(validateDiscountFailure(error.response?.data?.msg || error.message));
  }
};

// Get active discounts
export const getActiveDiscounts = () => async (dispatch: any): Promise<void> => {
  dispatch(getAllDiscountsRequest());
  try {
    const { data } = await axiosInstance.get(
      `${BASE_URL}discounts/?active=true&page=1&page_size=100`
    );
    dispatch(getAllDiscountsSuccess(data.results));
  } catch (error: any) {
    dispatch(getAllDiscountsFailure(error.response?.data?.msg || error.message));
  }
};

// Get discounts by type
export const getDiscountsByType = (type: string) => async (dispatch: any): Promise<void> => {
  dispatch(getAllDiscountsRequest());
  try {
    const { data } = await axiosInstance.get(
      `${BASE_URL}discounts/?type=${type}&page=1&page_size=100`
    );
    dispatch(getAllDiscountsSuccess(data.results));
  } catch (error: any) {
    dispatch(getAllDiscountsFailure(error.response?.data?.msg || error.message));
  }
};

// Get user-specific discounts
export const getUserDiscounts = (token: string) => async (dispatch: any): Promise<void> => {
  dispatch(getAllDiscountsRequest());
  try {
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    
    const { data } = await axiosInstance.get(
      `${BASE_URL}discounts/user/`,
      config
    );
    dispatch(getAllDiscountsSuccess(data.results));
  } catch (error: any) {
    dispatch(getAllDiscountsFailure(error.response?.data?.msg || error.message));
  }
};
