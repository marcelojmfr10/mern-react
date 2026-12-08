# AGENTS.md — 10-calendar

Calendario de eventos con autenticación, consumiendo `11-calendar-backend`.

## Stack

- React 18.2.0
- Vite 6.2.0
- Redux Toolkit 2.6.1
- React Router 7.4.0
- Axios 1.8.4
- Jest 29.7.0

## Comandos

Gestor de paquetes: `pnpm`.

| Comando | Ejecuta |
|---|---|
| `pnpm run dev` | `vite` |
| `pnpm run build` | `vite build` |
| `pnpm run lint` | `eslint .` |
| `pnpm run preview` | `vite preview` |
| `pnpm test` | `jest --watchAll` |

## Estructura

| Ruta | Contenido |
|---|---|
| `src/auth/` | Login/registro |
| `src/calendar/` | Página, modal, FABs |
| `src/store/` | Slices auth, calendar, ui |
| `src/hooks/` | `useAuthStore`, `useCalendarStore`, `useUiStore` |
| `api/` | Instancia axios con token |
| `tests/` | Fixtures y mocks |

## Arquitectura

- Componentes solo usan los hooks `use*Store`, que encapsulan Redux y las llamadas HTTP.

## Convenciones

- JSX en JavaScript, componentes funcionales con named exports.
- Tests con Jest + Testing Library en `tests/` replicando `src/`.

## Precauciones

- Requiere backend en `http://localhost:4000/api`.
- Variables de entorno: `VITE_MODE`, `VITE_API_URL`. No versionar valores reales.

Más detalle en [README.md](./README.md).
