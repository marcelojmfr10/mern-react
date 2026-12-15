import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthStatus, User } from "../../types";

interface AuthState {
  status: AuthStatus;
  user: User;
  errorMessage: string | undefined;
}

const initialState: AuthState = {
  status: "checking",
  user: {},
  errorMessage: undefined,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    onChecking: (state) => {
      state.status = "checking";
      state.user = {};
      state.errorMessage = undefined;
    },
    onLogin: (state, { payload }: PayloadAction<User>) => {
      state.status = "authenticated";
      state.user = payload;
      state.errorMessage = undefined;
    },
    onLogout: (state, { payload }: PayloadAction<string | undefined>) => {
      state.status = "not-authenticated";
      state.user = {};
      state.errorMessage = payload;
    },
    clearErrorMessage: (state) => {
      state.errorMessage = undefined;
    },
  },
});

// Action creators are generated for each case reducer function
export const { clearErrorMessage, onChecking, onLogin, onLogout } =
  authSlice.actions;
