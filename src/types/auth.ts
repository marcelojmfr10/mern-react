export type AuthStatus = "checking" | "authenticated" | "not-authenticated";

// Sin sesión iniciada el usuario es un objeto vacío
export interface User {
  uid?: string;
  name?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData extends LoginCredentials {
  name: string;
}
