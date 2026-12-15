# Calendar APP

## Development
1. Renombrar el archivo env.template por .env
2. Hacer los cambios respectivos en las variables de entorno

```
VITE_API_URL=http://localhost:4000/api
```
## Scripts
- `pnpm dev`: servidor de desarrollo
- `pnpm typecheck`: verificación de tipos con TypeScript
- `pnpm build`: verificación de tipos y build de producción
- `pnpm lint`: ESLint
- `pnpm test`: pruebas con Jest. Las de `calendarApi` y `useAuthStore` necesitan el backend en ejecución y un archivo `.env.test`
