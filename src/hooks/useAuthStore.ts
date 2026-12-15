import { calendarApi } from "../../api";
import {
  clearErrorMessage,
  onChecking,
  onLogin,
  onLogout,
  onLogoutCalendar,
} from "../store";
import { getApiErrorMessage } from "../helpers";
import type { AuthResponse, LoginCredentials, RegisterData } from "../types";
import { useAppDispatch, useAppSelector } from "./useAppStore";

export const useAuthStore = () => {
  const { status, user, errorMessage } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  const startLogin = async ({ email, password }: LoginCredentials) => {
    dispatch(onChecking());
    try {
      const { data } = await calendarApi.post<AuthResponse>("/auth", {
        email,
        password,
      });
      localStorage.setItem("token", data.token);
      localStorage.setItem("token-init-date", String(new Date().getTime()));

      dispatch(onLogin({ name: data.name, uid: data.uid }));
    } catch {
      dispatch(onLogout("Credenciales incorrectas"));
      setTimeout(() => {
        dispatch(clearErrorMessage());
      }, 10);
    }
  };

  const startRegister = async ({ email, password, name }: RegisterData) => {
    dispatch(onChecking());
    try {
      const { data } = await calendarApi.post<AuthResponse>("/auth/new", {
        email,
        password,
        name,
      });
      localStorage.setItem("token", data.token);
      localStorage.setItem("token-init-date", String(new Date().getTime()));

      dispatch(onLogin({ name: data.name, uid: data.uid }));
    } catch (error) {
      dispatch(onLogout(getApiErrorMessage(error)));
      setTimeout(() => {
        dispatch(clearErrorMessage());
      }, 10);
    }
  };

  const checkAuthToken = async () => {
    const token = localStorage.getItem("token");
    if (!token) return dispatch(onLogout());

    try {
      const { data } = await calendarApi.get<AuthResponse>("/auth/renew");
      localStorage.setItem("token", data.token);
      localStorage.setItem("token-init-date", String(new Date().getTime()));

      dispatch(onLogin({ name: data.name, uid: data.uid }));
    } catch {
      localStorage.clear();
      dispatch(onLogout());
    }
  };

  const startLogout = () => {
    localStorage.clear();
    dispatch(onLogoutCalendar());
    dispatch(onLogout());
  };

  return {
    //* propiedades
    status,
    user,
    errorMessage,

    //* métodos
    checkAuthToken,
    startLogin,
    startLogout,
    startRegister,
  };
};
