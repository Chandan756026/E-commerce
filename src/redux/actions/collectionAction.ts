/* eslint-disable @typescript-eslint/no-explicit-any */
import axiosInstance from "@/utils/axiosInstance";
import {
  getAllCollectionsRequest,
  getAllCollectionsSuccess,
  getAllCollectionsFailure,
  getCollectionDetailsRequest,
  getCollectionDetailsSuccess,
  getCollectionDetailsFailure,
} from "../slices/collectionSlices";
import { BASE_URL } from "@/utils/api";

// Get all collections
export const getAllCollections = () => async (dispatch: any): Promise<void> => {
  dispatch(getAllCollectionsRequest());
  try {
    const { data } = await axiosInstance.get(
      `${BASE_URL}collections/?page=1&page_size=100`
    );
    dispatch(getAllCollectionsSuccess(data.results));
  } catch (error: any) {
    dispatch(getAllCollectionsFailure(error.response?.data?.msg || error.message));
  }
};

// Get collection by ID
export const getCollectionById = (slug: any) => async (dispatch: any): Promise<void> => {
  dispatch(getCollectionDetailsRequest());
  try {
    // console.log(id);
    const { data } = await axiosInstance.get(`${BASE_URL}collections/${slug}`);
    dispatch(getCollectionDetailsSuccess(data));
  } catch (error: any) {
    dispatch(getCollectionDetailsFailure(error.response?.data?.msg || error.message));
  }
};