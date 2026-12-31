/* eslint-disable @typescript-eslint/no-explicit-any */
import axiosInstance from "@/utils/axiosInstance";

import { BASE_URL } from "@/utils/api";
import { getOrCreateGuestId } from "@/utils/guestId";
import { createWishlistFailure, createWishlistRequest, createWishlistSuccess, deleteWishlistFailure, deleteWishlistRequest, deleteWishlistSuccess, getAllWishlistsFailure, getAllWishlistsRequest, getAllWishlistsSuccess } from "../slices/wishlistSlices";

interface Config {
    headers: Record<string, string>;
}

const buildWishlistHeaders = (token?: string | null) => {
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

// interface WishlistData {
//     results: any; // Replace `any` with the actual type of the product data if known
// }

// interface ErrorResponse {
//     response: {
//         data: {
//             msg: string;
//         };
//     };
// }


export const getAllWishlist = (token:string|null|undefined) => async (dispatch: any): Promise<void> => {
    
    dispatch(getAllWishlistsRequest());
    try {
        const { data } = await axiosInstance.get(
            `${BASE_URL}wishlist`,
            buildWishlistHeaders(token)
        );
        dispatch(getAllWishlistsSuccess(data.data.products));
    } catch (error: any) {
        // console.log(error);

        // const errorResponse: ErrorResponse = error;
        dispatch(getAllWishlistsFailure(error.response.data.msg));
    }
};

export const createWishlist = (token:string|null|undefined, variant_id: number) => async (dispatch: any): Promise<void> => {
    dispatch(createWishlistRequest());
    // console.log(token, id);

    try {
        const { data: responseData } = await axiosInstance.post(
            `${BASE_URL}wishlist/update/`,
            { variant_id: variant_id },
            buildWishlistHeaders(token)
        );
        dispatch(createWishlistSuccess(responseData));
    } catch (error: any) {
        // console.log(error);
        // const errorResponse: ErrorResponse = error;
        dispatch(createWishlistFailure(error.response.data));
    }
};

export const deleteWishlist = (token:string|null|undefined, id: number) => async (dispatch: any): Promise<void> => {
    dispatch(deleteWishlistRequest());
    try {
        const { data } = await axiosInstance.delete(
            `${BASE_URL}wishlist/update/`,
            {
                params: { variant_id: id },
                data: { variant_id: id },
                ...buildWishlistHeaders(token),
            }
        );
        dispatch(deleteWishlistSuccess(data));
    } catch (error: any) {
        // console.log(error);
        // const errorResponse: ErrorResponse = error;
        dispatch(deleteWishlistFailure(error.response.data.msg));
    }
}


// export const getWishlistById = (id) => async (dispatch) => {
//   dispatch(getWishlistByIdRequest());
//   try {
//     const config = {
//       headers: {
//         "Content-Type": "application/json",
//       },
//     };
//     console.log(id);
//     const { data } = await axiosInstance.get(`${BASE_URL}brandkits/${id}`);
//     dispatch(getWishlistByIdSuccess(data.brandKit));
//   } catch (error) {
//     dispatch(getWishlistByIdFailure(error.response.data));
//   }
// };
