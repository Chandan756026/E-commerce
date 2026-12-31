import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  allDeliveries: {
    deliveries: [],
    loading: false,
    error: null,
  },
  createDelivery: {
    delivery: null,
    loading: false,
    error: null,
  },
  updateDelivery: {
    delivery: null,
    loading: false,
    error: null,
  },
  deleteDelivery: {
    delivery: null,
    loading: false,
    error: null,
  },
};

const deliverySlice = createSlice({
  name: "delivery",
  initialState,
  reducers: {
    // GET ALL
    getAllDeliveriesRequest: (state) => {
      state.allDeliveries.loading = true;
    },
    getAllDeliveriesSuccess: (state, action) => {
      state.allDeliveries.loading = false;
      state.allDeliveries.deliveries = action.payload;
    },
    getAllDeliveriesFailure: (state, action) => {
      state.allDeliveries.loading = false;
      state.allDeliveries.deliveries = [];
      state.allDeliveries.error = action.payload;
    },

    // CREATE
    createDeliveryRequest: (state) => {
      state.createDelivery.loading = true;
    },
    createDeliverySuccess: (state, action) => {
      state.createDelivery.loading = false;
      state.createDelivery.delivery = action.payload;
    },
    createDeliveryFailure: (state, action) => {
      state.createDelivery.loading = false;
      state.createDelivery.error = action.payload;
    },

    // UPDATE
    updateDeliveryRequest: (state) => {
      state.updateDelivery.loading = true;
      state.updateDelivery.error = null;
    },
    updateDeliverySuccess: (state, action) => {
      state.updateDelivery.loading = false;
      state.updateDelivery.delivery = action.payload;
    },
    updateDeliveryFailure: (state, action) => {
      state.updateDelivery.loading = false;
      state.updateDelivery.error = action.payload;
    },

    // DELETE
    deleteDeliveryRequest: (state) => {
      state.deleteDelivery.loading = true;
    },
    deleteDeliverySuccess: (state, action) => {
      state.deleteDelivery.loading = false;
      state.deleteDelivery.delivery = action.payload;
    },
    deleteDeliveryFailure: (state, action) => {
      state.deleteDelivery.loading = false;
      state.deleteDelivery.error = action.payload;
    },
  },
});

export const {
  getAllDeliveriesRequest,
  getAllDeliveriesSuccess,
  getAllDeliveriesFailure,
  createDeliveryRequest,
  createDeliverySuccess,
  createDeliveryFailure,
  updateDeliveryRequest,
  updateDeliverySuccess,
  updateDeliveryFailure,
  deleteDeliveryRequest,
  deleteDeliverySuccess,
  deleteDeliveryFailure,
} = deliverySlice.actions;

export default deliverySlice.reducer;
