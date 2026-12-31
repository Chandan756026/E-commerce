import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  allCategories: {
    categories: [],
    loading: false,
    error: null,
  },
  headerCategories: {
    categories: [],
    loading: false,
    error: null,
    loaded: false,
  },
  categoryDetails: {
    category: {},
    loading: false,
    error: null,
  },
  
};

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    getAllCategoriesRequest: (state) => {
      state.allCategories.loading = true;
    },
    getAllCategoriesSuccess: (state, action) => {
      state.allCategories.loading = false;
      state.allCategories.categories = action.payload;
    },
    getAllCategoriesFailure: (state, action) => {
      state.allCategories.loading = false;
      state.allCategories.error = action.payload;
    },
    getHeaderCategoriesRequest: (state) => {
      state.headerCategories.loading = true;
      state.headerCategories.error = null;
    },
    getHeaderCategoriesSuccess: (state, action) => {
      state.headerCategories.loading = false;
      state.headerCategories.loaded = true;
      state.headerCategories.categories = action.payload;
    },
    getHeaderCategoriesFailure: (state, action) => {
      state.headerCategories.loading = false;
      state.headerCategories.loaded = true;
      state.headerCategories.error = action.payload;
    },
    getCategoryDetailsRequest: (state) => {
      state.categoryDetails.loading = true;
    },
    getCategoryDetailsSuccess: (state, action) => {
      state.categoryDetails.loading = false;
      state.categoryDetails.category = action.payload;
    },
    getCategoryDetailsFailure: (state, action) => {
      state.categoryDetails.loading = false;
      state.categoryDetails.error = action.payload;
    },
  },
});

export const {
  getAllCategoriesRequest,
  getAllCategoriesSuccess,
  getAllCategoriesFailure,
  getHeaderCategoriesRequest,
  getHeaderCategoriesSuccess,
  getHeaderCategoriesFailure,
  getCategoryDetailsRequest,
  getCategoryDetailsSuccess,
  getCategoryDetailsFailure,
} = categorySlice.actions;

export default categorySlice.reducer;
