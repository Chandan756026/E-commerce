import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    allCarts: {
      carts: {},
      loading: false,
      error: null,
    },
    createCart: {
      cart: null,
      loading: false,
      error: null,
    },
    deleteCart: {
      cart: null,
      loading: false,
      error: null,
    },
    updateCart: {
      cart: null,
      loading: false,
      error: null,
    },
    applyCoupon: {
      result: null,
      loading: false,
      error: null,
      success: false,
    },
    removeCoupon: {
      result: null,
      loading: false,
      error: null,
      success: false,
    },
  };

  const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
      getAllCartsRequest: (state) => {
        state.allCarts.loading = true;
      },
      getAllCartsSuccess: (state, action) => {
        state.allCarts.loading = false;
        state.allCarts.carts = action.payload;
      },
      getAllCartsFailure: (state, action) => {
        state.allCarts.loading = false;
        state.allCarts.error = action.payload;
      },
      createCartRequest: (state) => {
        state.createCart.loading = true;
      },
      createCartSuccess: (state, action) => {
        state.createCart.loading = false;
        state.createCart.cart = action.payload;
      },
      createCartFailure: (state, action) => {
        state.createCart.loading = false;
        state.createCart.error = action.payload;
      },
      deleteCartRequest: (state) => {
        state.deleteCart.loading = true;
      },
      deleteCartSuccess: (state, action) => {
        state.deleteCart.loading = false;
        state.deleteCart.cart = action.payload;
      },
      deleteCartFailure: (state, action) => {
        state.deleteCart.loading = false;
        state.deleteCart.error = action.payload;
      },
      updateCartRequest: (state) => {
        state.updateCart.loading = true;
      },
      updateCartSuccess: (state, action) => {
        state.updateCart.loading = false;
        state.updateCart.cart = action.payload;
      },
      updateCartFailure: (state, action) => {
        state.updateCart.loading = false;
        state.updateCart.error = action.payload;
      },
      applyCouponRequest: (state) => {
        state.applyCoupon.loading = true;
        state.applyCoupon.error = null;
        state.applyCoupon.success = false;
      },
      applyCouponSuccess: (state, action) => {
        state.applyCoupon.loading = false;
        state.applyCoupon.result = action.payload;
        state.applyCoupon.success = true;
      },
      applyCouponFailure: (state, action) => {
        state.applyCoupon.loading = false;
        state.applyCoupon.error = action.payload;
        state.applyCoupon.success = false;
      },
      removeCouponRequest: (state) => {
        state.removeCoupon.loading = true;
        state.removeCoupon.error = null;
        state.removeCoupon.success = false;
      },
      removeCouponSuccess: (state, action) => {
        state.removeCoupon.loading = false;
        state.removeCoupon.result = action.payload;
        state.removeCoupon.success = true;
      },
      removeCouponFailure: (state, action) => {
        state.removeCoupon.loading = false;
        state.removeCoupon.error = action.payload;
        state.removeCoupon.success = false;
      },
      resetCartState: () => initialState,
    },
  });
  
  export const {
    getAllCartsRequest,
    getAllCartsSuccess,
    getAllCartsFailure,
    createCartRequest,
    createCartSuccess,
    createCartFailure,
    deleteCartRequest,
    deleteCartSuccess,
    deleteCartFailure,
    updateCartRequest,
    updateCartSuccess,
    updateCartFailure,
    applyCouponRequest,
    applyCouponSuccess,
    applyCouponFailure,
    removeCouponRequest,
    removeCouponSuccess,
    removeCouponFailure,
    resetCartState,
  } = cartSlice.actions;
  
  export default cartSlice.reducer;
