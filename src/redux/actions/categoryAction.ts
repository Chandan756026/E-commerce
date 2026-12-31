/* eslint-disable @typescript-eslint/no-explicit-any */
import axiosInstance from "@/utils/axiosInstance";
import {
  getAllCategoriesRequest,
  getAllCategoriesSuccess,
  getAllCategoriesFailure,
  getHeaderCategoriesRequest,
  getHeaderCategoriesSuccess,
  getHeaderCategoriesFailure,
  getCategoryDetailsRequest,
  getCategoryDetailsSuccess,
  getCategoryDetailsFailure,
} from "../slices/categorySlices";
import { BASE_URL } from "@/utils/api";

// Get all categories
export const getAllCategories = () => async (dispatch: any): Promise<void> => {
  dispatch(getAllCategoriesRequest());
  try {
    const { data } = await axiosInstance.get(
      `${BASE_URL}categories/?page=1&page_size=100`
    );
    dispatch(getAllCategoriesSuccess(data.results));
  } catch (error: any) {
    dispatch(getAllCategoriesFailure(error.response?.data?.msg || error.message));
  }
};

// Get top-level categories for the site header
export const getHeaderCategories =
  () =>
  async (dispatch: any): Promise<void> => {
    dispatch(getHeaderCategoriesRequest());
    try {
      const { data } = await axiosInstance.get(
        `${BASE_URL}categories/?parent=null&page=1&page_size=100`
      );
      dispatch(getHeaderCategoriesSuccess(data.results || []));
    } catch (error: any) {
      dispatch(
        getHeaderCategoriesFailure(error.response?.data?.msg || error.message)
      );
    }
  };

// Get category by ID
export const getCategoryById = (slug: any) => async (dispatch: any): Promise<void> => {
  dispatch(getCategoryDetailsRequest());
  try {
    const { data } = await axiosInstance.get(`${BASE_URL}categories/${slug}/products`);
    dispatch(getCategoryDetailsSuccess(data));
  } catch (error: any) {
    dispatch(getCategoryDetailsFailure(error.response?.data?.msg || error.message));
  }
};



// Get parent categories
// export const getParentCategories = () => async (dispatch: any): Promise<void> => {
//   dispatch(getAllCategoriesRequest());
//   try {
//     const { data } = await axiosInstance.get(
//       `${BASE_URL}categories/?parent=null&page=1&page_size=100`
//     );
//     console.log(data);
//     dispatch(getAllCategoriesSuccess(data.results));
//   } catch (error: any) {
//     dispatch(getAllCategoriesFailure(error.response?.data?.msg || error.message));
//   }
// };

// Get subcategories by parent ID
// export const getSubcategories = (parentId: any) => async (dispatch: any): Promise<void> => {
//   dispatch(getAllCategoriesRequest());
//   try {
//     const { data } = await axiosInstance.get(
//       `${BASE_URL}categories/?parent=${parentId}&page=1&page_size=100`
//     );
//     console.log(data);
//     dispatch(getAllCategoriesSuccess(data.results));
//   } catch (error: any) {
//     dispatch(getAllCategoriesFailure(error.response?.data?.msg || error.message));
//   }
// };

// Get featured categories
// export const getFeaturedCategories = () => async (dispatch: any): Promise<void> => {
//   dispatch(getAllCategoriesRequest());
//   try {
//     const { data } = await axiosInstance.get(
//       `${BASE_URL}categories/?featured=true&page=1&page_size=100`
//     );
//     console.log(data);
//     dispatch(getAllCategoriesSuccess(data.results));
//   } catch (error: any) {
//     dispatch(getAllCategoriesFailure(error.response?.data?.msg || error.message));
//   }
// };
