// El backend identifica al usuario con _id; los eventos guardados en la sesión actual, con uid
export interface EventUser {
  _id?: string;
  uid?: string;
  name?: string;
}

// Evento tal como se envía a guardar: puede no tener id ni usuario todavía
export interface CalendarEventDraft {
  id?: string;
  title: string;
  notes?: string;
  start: Date;
  end: Date;
  bgColor?: string;
  user?: EventUser;
}

export interface CalendarEventData extends CalendarEventDraft {
  user: EventUser;
}
