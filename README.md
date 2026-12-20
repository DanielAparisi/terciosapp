# Los Tercios — Web del equipo (Liga A+7)

Sitio web oficial del equipo de fútbol **Los Tercios** (Liga A+7), con información sobre la plantilla, equipaciones, historia del club y fichas individuales de jugadores.

## Stack tecnológico

- **Astro 5** + **React 19** (`@astrojs/react`)
- **Tailwind CSS v4** + **Flowbite** + `@midudev/tailwind-animations`
- **Onest** (`@fontsource-variable/onest`)
- **Groq SDK** (`groq-sdk`)

## Estructura principal

- `src/pages/index.astro`: página principal (`Intro`, `Equipaciones`, `Plantilla`, `Historia`, `Prefooter`, `Footer`).
- `src/pages/[id].astro`: rutas dinámicas para las fichas individuales de cada jugador.
- `src/components/`: componentes de interfaz (`Header`, `PlayerCard`, `SocialMedias`, `mail`, etc.).

## Puesta en marcha

```bash
npm install
npm run dev
```

### Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo local |
| `npm run build` | Build de producción |
| `npm run preview` | Vista previa del build generado |
