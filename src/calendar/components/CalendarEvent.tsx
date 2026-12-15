import type { EventProps } from "react-big-calendar";
import type { CalendarEventData } from "../../types";

export const CalendarEvent = ({ event }: EventProps<CalendarEventData>) => {
  const { title, user } = event;
  return (
    <>
      <strong>{title}</strong>
      <span> - {user.name}</span>
    </>
  );
};
