import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    allProducts: {
      products: [],
      count: 0,
      next: null,
      previous: null,
      page: 1,
      pageSize: 100,
      loading: false,
      error: null,
    },
    productDetails: {
      product: {},
      loading: false,
      error: null,
    },
  };

  const productSlice = createSlice({
    name: "product",
    initialState,
    reducers: {
      getAllProductsRequest: (state) => {
        state.allProducts.loading = true;
      },
      getAllProductsSuccess: (state, action) => {
        state.allProducts.loading = false;
        state.allProducts.error = null;
        state.allProducts.products = Array.isArray(action.payload)
          ? action.payload
          : action.payload.products;
        state.allProducts.count = Array.isArray(action.payload)
          ? action.payload.length
          : action.payload.count;
        state.allProducts.next = Array.isArray(action.payload)
          ? null
          : action.payload.next;
        state.allProducts.previous = Array.isArray(action.payload)
          ? null
          : action.payload.previous;
        state.allProducts.page = Array.isArray(action.payload)
          ? 1
          : action.payload.page;
        state.allProducts.pageSize = Array.isArray(action.payload)
          ? action.payload.length
          : action.payload.pageSize;
      },
      getAllProductsFailure: (state, action) => {
        state.allProducts.loading = false;
        state.allProducts.error = action.payload;
      },
      getProductDetailsRequest: (state) => {
        state.productDetails.loading = true;
      },
      getProductDetailsSuccess: (state, action) => {
        state.productDetails.loading = false;
        state.productDetails.product = action.payload;
      },
      getProductDetailsFailure: (state, action) => {
        state.productDetails.loading = false;
        state.productDetails.error = action.payload;  }
      
    },
  });
  
  export const {
    getAllProductsRequest,
    getAllProductsSuccess,
    getAllProductsFailure,
    getProductDetailsRequest,
    getProductDetailsSuccess,
    getProductDetailsFailure,
  } = productSlice.actions;
  
  export default productSlice.reducer;
