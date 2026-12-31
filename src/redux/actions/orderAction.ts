/* eslint-disable @typescript-eslint/no-explicit-any */
import axiosInstance from "@/utils/axiosInstance";

import { BASE_URL } from "@/utils/api";
import { createOrderFailure, createOrderRequest, createOrderSuccess, deleteOrderFailure, deleteOrderRequest, deleteOrderSuccess, getAllOrdersFailure, getAllOrdersRequest, getAllOrdersSuccess } from "../slices/orderSlices";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

interface Config {
    headers: {
        "Content-Type": string;
        Authorization: string;
    };
}

// interface OrderData {
//     results: any; // Replace `any` with the actual type of the product data if known
// }

// interface ErrorResponse {
//     response: {
//         data: {
//             msg: string;
//         };
//     };
// }


export const getAllOrder = (token:string|null|undefined) => async (dispatch: any): Promise<void> => {
    dispatch(getAllOrdersRequest());

    try {
        const config: Config = {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        };
        const { data } = await axiosInstance.get(
            `${BASE_URL}order/`,
            config
        );
        dispatch(getAllOrdersSuccess(data.results));
    } catch (error: any) {

        // const errorResponse: ErrorResponse = error;
        dispatch(getAllOrdersFailure(error.response.data.msg));
    }
};

export const createOrder = (token: string | null | undefined, router: string[] | AppRouterInstance, selectedAddressId: number) => async (dispatch: any): Promise<void> => {
    dispatch(createOrderRequest());
    // console.log(token, id);
    
    try {
        const config: Config = {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        };
        const { data: responseData } = await axiosInstance.post(
            `${BASE_URL}payments/razorpay/order/`,
            { address_id: selectedAddressId },
            config
        );
        dispatch(createOrderSuccess(responseData));
        router.push("/payment");
        
    } catch (error: any) {
        // const errorResponse: ErrorResponse = error;
        dispatch(createOrderFailure(error.response.data));
    }
};

export const deleteOrder = (token:string|null|undefined, id: string) => async (dispatch: any): Promise<void> => {
    dispatch(deleteOrderRequest());
    try {
        const config: Config = {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        };
        const { data } = await axiosInstance.delete(
            `${BASE_URL}orders/${id}`,
            config
        );
        dispatch(deleteOrderSuccess(data.results));
    } catch (error: any) {
        // console.log(error);
        // const errorResponse: ErrorResponse = error;
        dispatch(deleteOrderFailure(error.response.data.msg));
    }
}


// export const getOrderById = (id) => async (dispatch) => {
//   dispatch(getOrderByIdRequest());
//   try {
//     const config = {
//       headers: {
//         "Content-Type": "application/json",
//       },
//     };
//     console.log(id);
//     const { data } = await axiosInstance.get(`${BASE_URL}brandkits/${id}`);
//     dispatch(getOrderByIdSuccess(data.brandKit));
//   } catch (error) {
//     dispatch(getOrderByIdFailure(error.response.data));
//   }
// };
