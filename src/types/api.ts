import type { CalendarEventData } from "./calendar";

export interface AuthResponse {
  uid: string;
  name: string;
  token: string;
}

// Las fechas viajan como texto ISO
export interface ApiCalendarEvent
  extends Omit<CalendarEventData, "start" | "end"> {
  start: string;
  end: string;
}

export interface EventsResponse {
  eventos: ApiCalendarEvent[];
}

export interface CreateEventResponse {
  evento: { id: string };
}

export interface ApiErrorResponse {
  msg?: string;
}
