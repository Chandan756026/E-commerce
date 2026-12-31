import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    allOrders: {
      orders: [],
      loading: false,
      error: null,
    },
    createOrder: {
      order: null,
      loading: false,
      error: null,
    },
    deleteOrder: {
      order: null,
      loading: false,
      error: null,
    },
    updateOrder: {
      order: null,
      loading: false,
      error: null,
    },
  };

  const orderSlice = createSlice({
    name: "order",
    initialState,
    reducers: {
      getAllOrdersRequest: (state) => {
        state.allOrders.loading = true;
      },
      getAllOrdersSuccess: (state, action) => {
        state.allOrders.loading = false;
        state.allOrders.orders = action.payload;
      },
      getAllOrdersFailure: (state, action) => {
        state.allOrders.loading = false;
        state.allOrders.error = action.payload;
      },
      createOrderRequest: (state) => {
        state.createOrder.loading = true;
      },
      createOrderSuccess: (state, action) => {
        state.createOrder.loading = false;
        state.createOrder.order = action.payload;
      },
      createOrderFailure: (state, action) => {
        state.createOrder.loading = false;
        state.createOrder.error = action.payload;
      },
      deleteOrderRequest: (state) => {
        state.deleteOrder.loading = true;
      },
      deleteOrderSuccess: (state, action) => {
        state.deleteOrder.loading = false;
        state.deleteOrder.order = action.payload;
      },
      deleteOrderFailure: (state, action) => {
        state.deleteOrder.loading = false;
        state.deleteOrder.error = action.payload;
      },
      updateOrderRequest: (state) => {
        state.updateOrder.loading = true;
      },
      updateOrderSuccess: (state, action) => {
        state.updateOrder.loading = false;
        state.updateOrder.order = action.payload;
      },
      updateOrderFailure: (state, action) => {
        state.updateOrder.loading = false;
        state.updateOrder.error = action.payload;
      },
      
    },
  });
  
  export const {
    getAllOrdersRequest,
    getAllOrdersSuccess,
    getAllOrdersFailure,
    createOrderRequest,
    createOrderSuccess,
    createOrderFailure,
    deleteOrderRequest,
    deleteOrderSuccess,
    deleteOrderFailure,
    updateOrderRequest,
    updateOrderSuccess,
    updateOrderFailure,
  } = orderSlice.actions;
  
  export default orderSlice.reducer;