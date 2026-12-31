import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  sendOTP: {
    status: false,
    message: "",
    loading: false,
    error: null,
  },
  verifyOTP: {
    status: false,
    message: "",
    loading: false,
    error: null,
  },
  sendLoginOTP: {
    status: false,
    message: "",
    loading: false,
    error: null,
  },
  verifyLoginOTP: {
    status: false,
    message: "",
    loading: false,
    error: null,
  },
};

const registerSlice = createSlice({
  name: "registerUser",
  initialState,
  reducers: {
    sendOTPRequest: (state) => {
      state.sendOTP.loading = true;
    },
    sendOTPSuccess: (state, action) => {
      state.sendOTP.loading = false;
      state.sendOTP.status = true;
      state.sendOTP.message = action.payload;
    },
    sendOTPFailure: (state, action) => {
      state.sendOTP.loading = false;
      state.sendOTP.error = action.payload;
      state.sendOTP.status = false;
    },
    verifyOTPRequest: (state) => {
      state.verifyOTP.loading = true;
    },
    verifyOTPSuccess: (state, action) => {
      state.verifyOTP.loading = false;
      state.verifyOTP.status = true;
      state.verifyOTP.message = action.payload;
    },
    verifyOTPFailure: (state, action) => {
      state.verifyOTP.loading = false;
      state.verifyOTP.error = action.payload;
    },

    sendLoginOTPRequest: (state) => {
      state.sendLoginOTP.loading = true;
    },
    sendLoginOTPSuccess: (state, action) => {
      state.sendLoginOTP.loading = false;
      state.sendLoginOTP.status = true;
      state.sendLoginOTP.message = action.payload;
    },
    sendLoginOTPFailure: (state, action) => {
      state.sendLoginOTP.loading = false;
      state.sendLoginOTP.error = action.payload;
      state.sendLoginOTP.status = false;
    },
    verifyLoginOTPRequest: (state) => {
      state.verifyLoginOTP.loading = true;
    },
    verifyLoginOTPSuccess: (state, action) => {
      state.verifyLoginOTP.loading = false;
      state.verifyLoginOTP.status = true;
      state.verifyLoginOTP.message = action.payload;
    },
    verifyLoginOTPFailure: (state, action) => {
      state.verifyLoginOTP.loading = false;
      state.verifyLoginOTP.error = action.payload;
    },
  },
});

export const {
  sendOTPRequest,
  sendOTPSuccess,
  sendOTPFailure,
  verifyOTPRequest,
  verifyOTPSuccess,
  verifyOTPFailure,
  sendLoginOTPRequest,
  sendLoginOTPSuccess,
  sendLoginOTPFailure,
  verifyLoginOTPRequest,
  verifyLoginOTPSuccess,
  verifyLoginOTPFailure,
} = registerSlice.actions;

export default registerSlice.reducer;
