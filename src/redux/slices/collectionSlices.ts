import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  allCollections: {
    collections: [],
    loading: false,
    error: null,
  },
  collectionDetails: {
    collection: {},
    loading: false,
    error: null,
  },
  
};

const collectionSlice = createSlice({
  name: "collection",
  initialState,
  reducers: {
    getAllCollectionsRequest: (state) => {
      state.allCollections.loading = true;
    },
    getAllCollectionsSuccess: (state, action) => {
      state.allCollections.loading = false;
      state.allCollections.collections = action.payload;
    },
    getAllCollectionsFailure: (state, action) => {
      state.allCollections.loading = false;
      state.allCollections.error = action.payload;
    },
    getCollectionDetailsRequest: (state) => {
      state.collectionDetails.loading = true;
    },
    getCollectionDetailsSuccess: (state, action) => {
      state.collectionDetails.loading = false;
      state.collectionDetails.collection = action.payload;
    },
    getCollectionDetailsFailure: (state, action) => {
      state.collectionDetails.loading = false;
      state.collectionDetails.error = action.payload;
    },
  },
});

export const {
  getAllCollectionsRequest,
  getAllCollectionsSuccess,
  getAllCollectionsFailure,
  getCollectionDetailsRequest,
  getCollectionDetailsSuccess,
  getCollectionDetailsFailure,
} = collectionSlice.actions;

export default collectionSlice.reducer;
