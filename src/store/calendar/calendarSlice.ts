import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CalendarEventData } from "../../types";

interface CalendarState {
  isLoadingEvents: boolean;
  events: CalendarEventData[];
  activeEvent: CalendarEventData | null;
}

// const tempEvent = {
//   id: new Date().getTime(),
//   title: 'Cumpleaños del jefe',
//   notes: 'hay que comprar el pastel',
//   start: new Date(),
//   end: addHours(new Date(), 2),
//   bgColor: '#fafafa',
//   user: {
//     _id: '123',
//     name: 'Marcelo'
//   }
// }

const initialState: CalendarState = {
  isLoadingEvents: true,
  events: [
    //tempEvent
  ],
  activeEvent: null,
};

export const calendarSlice = createSlice({
  name: "calendar",
  initialState,
  reducers: {
    onSetActiveEvent: (
      state,
      { payload }: PayloadAction<CalendarEventData | null>,
    ) => {
      state.activeEvent = payload;
    },
    onAddNewEvent: (state, { payload }: PayloadAction<CalendarEventData>) => {
      state.events.push(payload);
      state.activeEvent = null;
    },
    onUpdateEvent: (state, { payload }: PayloadAction<CalendarEventData>) => {
      state.events = state.events.map((event) => {
        if (event.id === payload.id) {
          return payload;
        }

        return event;
      });
    },
    onDeleteEvent: (state) => {
      if (state.activeEvent) {
        state.events = state.events.filter(
          (event) => event.id !== state.activeEvent?.id,
        );
        state.activeEvent = null;
      }
    },
    onLoadEvents: (
      state,
      { payload = [] }: PayloadAction<CalendarEventData[] | undefined>,
    ) => {
      state.isLoadingEvents = false;
      // state.events = payload;
      payload.forEach((event) => {
        const exists = state.events.some((dbEvent) => dbEvent.id === event.id);
        if (!exists) {
          state.events.push(event);
        }
      });
    },
    onLogoutCalendar: (state) => {
      state.isLoadingEvents = true;
      state.events = [];
      state.activeEvent = null;
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  onSetActiveEvent,
  onAddNewEvent,
  onUpdateEvent,
  onDeleteEvent,
  onLoadEvents,
  onLogoutCalendar,
} = calendarSlice.actions;
