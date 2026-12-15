import { parseISO } from "date-fns";
import type { ApiCalendarEvent, CalendarEventData } from "../types";

export const convertEventsToDateEvents = (
  events: ApiCalendarEvent[] = [],
): CalendarEventData[] => {
  return events.map((event) => ({
    ...event,
    start: parseISO(event.start),
    end: parseISO(event.end),
  }));
};
