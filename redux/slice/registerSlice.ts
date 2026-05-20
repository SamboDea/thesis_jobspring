import { createSlice } from "@reduxjs/toolkit";

interface RegisterState {
  isLoading: boolean;
}

const initialState: RegisterState = {
  isLoading: false,
};

const registerSlice = createSlice({
  name: "register",
  initialState,
  reducers: {
    submitStart(state) {
      state.isLoading = true;
    },
    submitSuccess(state) {
      state.isLoading = false;
    },
    submitFailure(state) {
      state.isLoading = false;
    },
    resetRegister(state) {
      state.isLoading = false;
    },
  },
});

export const {
  submitStart,
  submitSuccess,
  submitFailure,
  resetRegister,
} = registerSlice.actions;

export default registerSlice.reducer;