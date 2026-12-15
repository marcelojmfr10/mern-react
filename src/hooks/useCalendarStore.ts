import {
  onAddNewEvent,
  onDeleteEvent,
  onLoadEvents,
  onSetActiveEvent,
  onUpdateEvent,
} from "../store";
import { calendarApi } from "../../api";
import { convertEventsToDateEvents, getApiErrorMessage } from "../helpers";
import type {
  CalendarEventData,
  CalendarEventDraft,
  CreateEventResponse,
  EventsResponse,
} from "../types";
import { useAppDispatch, useAppSelector } from "./useAppStore";
import Swal from "sweetalert2";

export const useCalendarStore = () => {
  const dispatch = useAppDispatch();
  const { events, activeEvent } = useAppSelector((state) => state.calendar);
  const { user } = useAppSelector((state) => state.auth);

  const setActiveEvent = (calendarEvent: CalendarEventData) => {
    dispatch(onSetActiveEvent(calendarEvent));
  };

  const startSavingEvent = async (calendarEvent: CalendarEventDraft) => {
    try {
      if (calendarEvent.id) {
        //actualizando
        await calendarApi.put(`/events/${calendarEvent.id}`, calendarEvent);
        dispatch(onUpdateEvent({ ...calendarEvent, user }));
        return;
      }

      //creando
      const { data } = await calendarApi.post<CreateEventResponse>(
        "/events",
        calendarEvent,
      );
      dispatch(onAddNewEvent({ ...calendarEvent, id: data.evento.id, user }));
    } catch (error) {
      console.log(error);
      Swal.fire("Error al guardar", getApiErrorMessage(error), "error");
    }
  };

  const startDeletingEvent = async () => {
    if (!activeEvent) return;

    try {
      await calendarApi.delete(`/events/${activeEvent.id}`);
      dispatch(onDeleteEvent());
    } catch (error) {
      console.log(error);
      Swal.fire("Error al eliminar", getApiErrorMessage(error), "error");
    }
  };

  const startLoadingEvents = async () => {
    try {
      const { data } = await calendarApi.get<EventsResponse>("/events");
      const events = convertEventsToDateEvents(data.eventos);
      dispatch(onLoadEvents(events));
    } catch (error) {
      console.log("Error cargando eventos");
      console.log(error);
    }
  };

  return {
    //* propiedades
    activeEvent,
    events,
    hasEventSelected: !!activeEvent,

    //* métodos
    startDeletingEvent,
    setActiveEvent,
    startSavingEvent,
    startLoadingEvents,
  };
};
