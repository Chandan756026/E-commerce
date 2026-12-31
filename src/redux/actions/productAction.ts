/* eslint-disable @typescript-eslint/no-explicit-any */
import axiosInstance from "@/utils/axiosInstance";
import { getAllProductsFailure, getAllProductsRequest, getAllProductsSuccess, getProductDetailsFailure, getProductDetailsRequest, getProductDetailsSuccess } from "../slices/productSlices";
import { BASE_URL } from "@/utils/api";

// interface Config {
//     headers: {
//         "Content-Type": string;
//         Authorization: string;
//     };
// }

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


export const getAllProduct =
  (pageSize = 100, page = 1, search = "") =>
  async (dispatch: any): Promise<void> => {
    
    dispatch(getAllProductsRequest());
    try {
        // const config: Config = {
        //     headers: {
        //         "Content-Type": "application/json",
        //         Authorization: `Bearer ${token}`,
        //     },
        // };
        const params = new URLSearchParams({
            page: String(page),
            page_size: String(pageSize),
        });

        if (search.trim()) {
            params.set("search", search.trim());
        }

        const { data } = await axiosInstance.get(
            `${BASE_URL}products/?${params.toString()}`,
            // config
        );
        dispatch(
            getAllProductsSuccess({
                products: data.results,
                count: data.count ?? data.results?.length ?? 0,
                next: data.next ?? null,
                previous: data.previous ?? null,
                page,
                pageSize,
            }),
        );
    } catch (error: any) {
        // console.log(error);

        // const errorResponse: ErrorResponse = error;
        dispatch(getAllProductsFailure(error.response.data.msg));
    }
};



export const getProductBySlug = (slug: any) => async (dispatch: (arg0: any) => void) => {
  dispatch(getProductDetailsRequest());
  try {
    const { data } = await axiosInstance.get(`${BASE_URL}products/${slug}`);
    dispatch(getProductDetailsSuccess(data));
  } catch (error:any) {
    dispatch(getProductDetailsFailure(error.response.data));
  }
};
