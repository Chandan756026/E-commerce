/* eslint-disable @typescript-eslint/no-explicit-any */
import axiosInstance from "@/utils/axiosInstance";
import { BASE_URL } from "@/utils/api";
import { createDeliveryFailure, createDeliveryRequest, createDeliverySuccess, deleteDeliveryFailure, deleteDeliveryRequest, deleteDeliverySuccess, getAllDeliveriesFailure, getAllDeliveriesRequest, getAllDeliveriesSuccess, updateDeliveryFailure, updateDeliveryRequest, updateDeliverySuccess } from "../slices/deliverySlice";


interface Config {
  headers: {
    "Content-Type": string;
    Authorization: string;
  };
}

// GET ALL
export const getAllDeliveries = (token: string | null | undefined) => async (dispatch: any) => {
  dispatch(getAllDeliveriesRequest());
  try {
    const config: Config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    const { data } = await axiosInstance.get(`${BASE_URL}delivery/`, config);
    dispatch(getAllDeliveriesSuccess(data.results));
  } catch (error: any) {
    dispatch(getAllDeliveriesFailure(error.response?.data?.msg || "Failed to fetch deliveries"));
  }
};

// CREATE
export const createDelivery = (token: string | null | undefined, deliveryData: any) => async (dispatch: any) => {
  dispatch(createDeliveryRequest());
  try {
    const config: Config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    const { data } = await axiosInstance.post(`${BASE_URL}delivery/`, deliveryData, config);
    dispatch(createDeliverySuccess(data));
  } catch (error: any) {
    dispatch(createDeliveryFailure(error.response?.data?.msg || "Failed to create delivery"));
  }
};

// UPDATE
export const updateDelivery = (token: string | null | undefined, id: string, deliveryData: any) => async (dispatch: any) => {
  dispatch(updateDeliveryRequest());
  try {
    const config: Config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    const { data } = await axiosInstance.put(`${BASE_URL}delivery/${id}/`, deliveryData, config);
    dispatch(updateDeliverySuccess(data));
  } catch (error: any) {
    dispatch(updateDeliveryFailure(error.response?.data?.msg || "Failed to update delivery"));
  }
};

// DELETE
export const deleteDelivery = (token: string | null | undefined, id: number) => async (dispatch: any) => {
  dispatch(deleteDeliveryRequest());
  try {
    const config: Config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    await axiosInstance.delete(`${BASE_URL}delivery/${id}/`, config);
    dispatch(deleteDeliverySuccess(id));
  } catch (error: any) {
    dispatch(deleteDeliveryFailure(error.response?.data?.msg || "Failed to delete delivery"));
  }
};
