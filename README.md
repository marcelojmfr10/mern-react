# 10-calendar

Calendario de eventos con autenticación, consumiendo `11-calendar-backend`.

## Stack

- React 18.2.0
- Vite 6.2.0
- Redux Toolkit 2.6.1
- React Router 7.4.0
- Axios 1.8.4
- Jest 29.7.0

## Arquitectura

- Componentes solo usan los hooks `use*Store`, que encapsulan Redux y las llamadas HTTP.

### Estructura

| Ruta | Contenido |
|---|---|
| `src/auth/` | Login/registro |
| `src/calendar/` | Página, modal, FABs |
| `src/store/` | Slices auth, calendar, ui |
| `src/hooks/` | `useAuthStore`, `useCalendarStore`, `useUiStore` |
| `api/` | Instancia axios con token |
| `tests/` | Fixtures y mocks |

## Puesta en marcha

```bash
pnpm install
cp .env.template .env   # completar valores
pnpm run dev
```

### Variables de entorno

Definidas a partir de `.env.template`:

- `VITE_MODE`
- `VITE_API_URL`

## Scripts

| Comando | Ejecuta |
|---|---|
| `pnpm run dev` | `vite` |
| `pnpm run build` | `vite build` |
| `pnpm run lint` | `eslint .` |
| `pnpm run preview` | `vite preview` |
| `pnpm test` | `jest --watchAll` |

## Notas

- Requiere backend en `http://localhost:4000/api`.
