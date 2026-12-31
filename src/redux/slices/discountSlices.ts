import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  allDiscounts: {
    discounts: [],
    loading: false,
    error: null,
  },
  discountDetails: {
    discount: {},
    loading: false,
    error: null,
  },
  applyDiscount: {
    loading: false,
    error: null,
    success: false,
    appliedDiscount: null,
  },
  validateDiscount: {
    loading: false,
    error: null,
    isValid: false,
    discount: null,
  },
};

const discountSlice = createSlice({
  name: "discount",
  initialState,
  reducers: {
    getAllDiscountsRequest: (state) => {
      state.allDiscounts.loading = true;
    },
    getAllDiscountsSuccess: (state, action) => {
      state.allDiscounts.loading = false;
      state.allDiscounts.discounts = action.payload;
    },
    getAllDiscountsFailure: (state, action) => {
      state.allDiscounts.loading = false;
      state.allDiscounts.error = action.payload;
    },
    getDiscountDetailsRequest: (state) => {
      state.discountDetails.loading = true;
    },
    getDiscountDetailsSuccess: (state, action) => {
      state.discountDetails.loading = false;
      state.discountDetails.discount = action.payload;
    },
    getDiscountDetailsFailure: (state, action) => {
      state.discountDetails.loading = false;
      state.discountDetails.error = action.payload;
    },
    applyDiscountRequest: (state) => {
      state.applyDiscount.loading = true;
      state.applyDiscount.success = false;
    },
    applyDiscountSuccess: (state, action) => {
      state.applyDiscount.loading = false;
      state.applyDiscount.success = true;
      state.applyDiscount.appliedDiscount = action.payload;
    },
    applyDiscountFailure: (state, action) => {
      state.applyDiscount.loading = false;
      state.applyDiscount.error = action.payload;
    },
    validateDiscountRequest: (state) => {
      state.validateDiscount.loading = true;
      state.validateDiscount.isValid = false;
    },
    validateDiscountSuccess: (state, action) => {
      state.validateDiscount.loading = false;
      state.validateDiscount.isValid = true;
      state.validateDiscount.discount = action.payload;
    },
    validateDiscountFailure: (state, action) => {
      state.validateDiscount.loading = false;
      state.validateDiscount.isValid = false;
      state.validateDiscount.error = action.payload;
    },
    // clearDiscountErrors: (state) => {
    //   state.allDiscounts.error = null;
    //   state.discountDetails.error = null;
    //   state.createDiscount.error = null;
    //   state.updateDiscount.error = null;
    //   state.deleteDiscount.error = null;
    //   state.applyDiscount.error = null;
    //   state.validateDiscount.error = null;
    // },
    // resetDiscountSuccess: (state) => {
    //   state.createDiscount.success = false;
    //   state.updateDiscount.success = false;
    //   state.deleteDiscount.success = false;
    //   state.applyDiscount.success = false;
    // },
    // clearAppliedDiscount: (state) => {
    //   state.applyDiscount.appliedDiscount = null;
    //   state.applyDiscount.success = false;
    // },
  },
});

export const {
  getAllDiscountsRequest,
  getAllDiscountsSuccess,
  getAllDiscountsFailure,
  getDiscountDetailsRequest,
  getDiscountDetailsSuccess,
  getDiscountDetailsFailure,
  applyDiscountRequest,
  applyDiscountSuccess,
  applyDiscountFailure,
  validateDiscountRequest,
  validateDiscountSuccess,
  validateDiscountFailure,
} = discountSlice.actions;

export default discountSlice.reducer;
