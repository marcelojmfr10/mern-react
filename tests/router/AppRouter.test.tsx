import { render, screen } from "@testing-library/react";
import { AppRouter } from "../../src/router/AppRouter";
import { useAuthStore } from "../../src/hooks/useAuthStore";
import { MemoryRouter } from "react-router";

jest.mock("../../src/hooks/useAuthStore");

jest.mock("../../src/calendar", () => ({
  CalendarPage: () => <h1>CalendarPage</h1>,
}));

// Cada prueba define sólo la parte del store que usa
const mockStore = (store: Partial<ReturnType<typeof useAuthStore>>) => {
  jest
    .mocked(useAuthStore)
    .mockReturnValue(store as ReturnType<typeof useAuthStore>);
};

describe("Pruebas en AppRouter", () => {
  const mockCheckAuthToken = jest.fn();

  beforeEach(() => jest.clearAllMocks());

  test("debe de mostrar la pantalla de carga y llamar checkAuthToken", () => {
    mockStore({
      status: "checking",
      checkAuthToken: mockCheckAuthToken,
    });
    render(<AppRouter />);
    expect(screen.getByText("Cargando...")).toBeTruthy();
    expect(mockCheckAuthToken).toHaveBeenCalled();
  });

  test("debe de mostar el login en caso de no estar autenticado", () => {
    mockStore({
      status: "not-authenticated",
      checkAuthToken: mockCheckAuthToken,
    });
    const { container } = render(
      <MemoryRouter initialEntries={["/auth2/algo/otracosa"]}>
        <AppRouter />
      </MemoryRouter>,
    );

    expect(screen.getByText("Ingreso")).toBeTruthy();
    expect(container).toMatchSnapshot();
  });

  test("debe de mostar el calendario si estamos autenticados", () => {
    mockStore({
      status: "authenticated",
      checkAuthToken: mockCheckAuthToken,
    });
    render(
      <MemoryRouter>
        <AppRouter />
      </MemoryRouter>,
    );

    expect(screen.getByText("CalendarPage")).toBeTruthy();
  });
});
