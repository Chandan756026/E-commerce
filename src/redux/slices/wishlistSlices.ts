import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    allWishlists: {
      wishlists: [],
      loading: false,
      error: null,
    },
    createWishlist: {
      wishlist: null,
      loading: false,
      error: null,
    },
    deleteWishlist: {
      wishlist: null,
      loading: false,
      error: null,
    },
    updateWishlist: {
      wishlist: null,
      loading: false,
      error: null,
    },
  };

  const wishlistSlice = createSlice({
    name: "wishlist",
    initialState,
    reducers: {
      getAllWishlistsRequest: (state) => {
        state.allWishlists.loading = true;
      },
      getAllWishlistsSuccess: (state, action) => {
        state.allWishlists.loading = false;
        state.allWishlists.wishlists = action.payload;
      },
      getAllWishlistsFailure: (state, action) => {
        state.allWishlists.loading = false;
        state.allWishlists.error = action.payload;
      },
      createWishlistRequest: (state) => {
        state.createWishlist.loading = true;
      },
      createWishlistSuccess: (state, action) => {
        state.createWishlist.loading = false;
        state.createWishlist.wishlist = action.payload;
      },
      createWishlistFailure: (state, action) => {
        state.createWishlist.loading = false;
        state.createWishlist.error = action.payload;
      },
      deleteWishlistRequest: (state) => {
        state.deleteWishlist.loading = true;
      },
      deleteWishlistSuccess: (state, action) => {
        state.deleteWishlist.loading = false;
        state.deleteWishlist.wishlist = action.payload;
      },
      deleteWishlistFailure: (state, action) => {
        state.deleteWishlist.loading = false;
        state.deleteWishlist.error = action.payload;
      },
      updateWishlistRequest: (state) => {
        state.updateWishlist.loading = true;
      },
      updateWishlistSuccess: (state, action) => {
        state.updateWishlist.loading = false;
        state.updateWishlist.wishlist = action.payload;
      },
      updateWishlistFailure: (state, action) => {
        state.updateWishlist.loading = false;
        state.updateWishlist.error = action.payload;
      },
      
    },
  });
  
  export const {
    getAllWishlistsRequest,
    getAllWishlistsSuccess,
    getAllWishlistsFailure,
    createWishlistRequest,
    createWishlistSuccess,
    createWishlistFailure,
    deleteWishlistRequest,
    deleteWishlistSuccess,
    deleteWishlistFailure,
    updateWishlistRequest,
    updateWishlistSuccess,
    updateWishlistFailure,
  } = wishlistSlice.actions;
  
  export default wishlistSlice.reducer;