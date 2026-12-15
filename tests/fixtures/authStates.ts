import type { RootState } from "../../src/store";

type AuthState = RootState["auth"];

export const initialState: AuthState = {
  status: "checking",
  user: {},
  errorMessage: undefined,
};

export const authenticatedState: AuthState = {
  status: "authenticated",
  user: {
    uid: "abc",
    name: "Marcelo",
  },
  errorMessage: undefined,
};

export const notAuthenticatedState: AuthState = {
  status: "not-authenticated",
  user: {},
  errorMessage: undefined,
};
