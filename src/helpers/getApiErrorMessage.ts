import { isAxiosError } from "axios";
import type { ApiErrorResponse } from "../types";

export const getApiErrorMessage = (error: unknown): string => {
  if (isAxiosError<ApiErrorResponse>(error) && error.response) {
    return error.response.data?.msg || "--";
  }

  return "No se pudo conectar con el servidor";
};
