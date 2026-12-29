# Jose Villeda · Portafolio

Monorepo con pnpm workspaces y Turborepo.

| Carpeta | Contenido |
| --- | --- |
| `apps/web` | Sitio en Astro |
| `apps/docs` | Storybook (Vite) y las historias |
| `packages/design-system` | Componentes (Base UI) y tokens (Tailwind) |

## Comandos

Desde la raíz, con la versión de Node de `.nvmrc`:

| Comando | Acción |
| --- | --- |
| `pnpm install` | Instala las dependencias |
| `pnpm dev` | Sitio en `localhost:4321` y Storybook en `localhost:6006` |
| `pnpm build` | Construye el sitio y Storybook |
| `pnpm check-types` | Revisa los tipos |
