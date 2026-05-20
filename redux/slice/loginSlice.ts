import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface LoginState {
  email: string;
  password: string;
  remember: boolean;
  isLoading: boolean;
}

const initialState: LoginState = {
  email: "",
  password: "",
  remember: false,
  isLoading: false,
};

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    setEmail(state, action: PayloadAction<string>) {
      state.email = action.payload;
    },
    setPassword(state, action: PayloadAction<string>) {
      state.password = action.payload;
    },
    setRemember(state, action: PayloadAction<boolean>) {
      state.remember = action.payload;
    },
    submitStart(state) {
      state.isLoading = true;
    },
    submitSuccess(state) {
      state.isLoading = false;
    },
    submitFailure(state) {
      state.isLoading = false;
    },
    resetForm() {
      return initialState;
    },
  },
});

export const {
  setEmail,
  setPassword,
  setRemember,
  submitStart,
  submitSuccess,
  submitFailure,
  resetForm,
} = loginSlice.actions;

export default loginSlice.reducer;
