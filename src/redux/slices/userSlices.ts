import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  phoneVerify: {
    status: {},
    loading: false,
    error: null,
  },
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
};

const userSlice = createSlice({
  name: "phoneverify",
  initialState,
  reducers: {
    getphoneVerifyRequest: (state) => {
      state.phoneVerify.loading = true;
    },
    getphoneVerifySuccess: (state, action) => {
      state.phoneVerify.loading = false;
      state.phoneVerify.status = action.payload;
    },
    getphoneVerifyFailure: (state, action) => {
      state.phoneVerify.loading = false;
      state.phoneVerify.error = action.payload;
    },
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
  },
});

export const {
  getphoneVerifyRequest,
  getphoneVerifySuccess,
  getphoneVerifyFailure,
  sendOTPRequest,
  sendOTPSuccess,
  sendOTPFailure,
  verifyOTPRequest,
  verifyOTPSuccess,
  verifyOTPFailure,
} = userSlice.actions;

export default userSlice.reducer;
