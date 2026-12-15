import type { RootState } from "../../src/store";
import type { CalendarEventData } from "../../src/types";

type CalendarState = RootState["calendar"];

export const events: CalendarEventData[] = [
  {
    id: "1",
    title: "Cumpleaños del jefe",
    notes: "hay que comprar el pastel",
    start: new Date("2024-03-30 13:00:00"),
    end: new Date("2024-03-30 15:00:00"),
    user: { _id: "abc", name: "Marcelo" },
  },
  {
    id: "2",
    title: "Cumpleaños de la rosa",
    notes: "notas",
    start: new Date("2024-03-29 13:00:00"),
    end: new Date("2024-03-29 15:00:00"),
    user: { _id: "abc", name: "Marcelo" },
  },
];

export const initialState: CalendarState = {
  isLoadingEvents: true,
  events: [],
  activeEvent: null,
};

export const calendarWithEventsState: CalendarState = {
  isLoadingEvents: false,
  events: [...events],
  activeEvent: null,
};

export const calendarWithActiveEventState: CalendarState = {
  isLoadingEvents: false,
  events: [...events],
  activeEvent: { ...events[0] },
};
