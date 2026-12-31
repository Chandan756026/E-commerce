import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartCount: 0,
  wishlistCount: 0,
  loading: false,
  error: null as string | null,
};

const countSlice = createSlice({
  name: "count",
  initialState,
  reducers: {
    getCountRequest: (state) => {
      state.loading = true;
    },
    getCountSuccess: (state, action) => {
      state.loading = false;
      state.cartCount = action.payload?.cart_count ?? 0;
      state.wishlistCount = action.payload?.wishlist_count ?? 0;
    },
    getCountFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { getCountRequest, getCountSuccess, getCountFailure } =
  countSlice.actions;

export default countSlice.reducer;
