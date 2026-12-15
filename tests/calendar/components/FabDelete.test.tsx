import { fireEvent, render, screen } from "@testing-library/react";
import { FabDelete } from "../../../src/calendar/components/FabDelete";
import { useCalendarStore } from "../../../src/hooks/useCalendarStore";

jest.mock("../../../src/hooks/useCalendarStore");

// Cada prueba define sólo la parte del store que usa
const mockStore = (store: Partial<ReturnType<typeof useCalendarStore>>) => {
  jest
    .mocked(useCalendarStore)
    .mockReturnValue(store as ReturnType<typeof useCalendarStore>);
};

describe("Pruebas en FabDelete", () => {
  const mockStartDeletingEvent = jest.fn();

  beforeEach(() => jest.clearAllMocks());

  test("debe de mostrar el componente correctamente", () => {
    mockStore({
      hasEventSelected: false,
    });

    render(<FabDelete />);
    const btn = screen.getByLabelText("btn-delete");
    expect(btn.classList).toContain("btn");
    expect(btn.classList).toContain("btn-danger");
    expect(btn.classList).toContain("fab-danger");
    expect(btn.style.display).toBe("none");
  });

  test("debe de mostrar el botón si hay un evento activo", () => {
    mockStore({
      hasEventSelected: true,
    });

    render(<FabDelete />);
    const btn = screen.getByLabelText("btn-delete");
    expect(btn.style.display).toBe("");
  });

  test("debe de llamar startDeletingEvent si hay evento activo", () => {
    mockStore({
      hasEventSelected: true,
      startDeletingEvent: mockStartDeletingEvent,
    });

    render(<FabDelete />);
    const btn = screen.getByLabelText("btn-delete");
    fireEvent.click(btn);

    expect(mockStartDeletingEvent).toHaveBeenCalled();
  });
});
