# Nexcor Landing

Landing page corporativa de **Nexcor**, empresa de tecnología e inteligencia artificial.

## Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- CSS nativo

## Estructura del proyecto

```
src/
├── app/                  # Rutas y layout de Next.js
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── layout/           # Header, Footer...
│   ├── sections/         # Hero, Servicios, Contacto...
│   └── ui/               # Botones, cards...
├── lib/                  # Utilidades y constantes
└── styles/               # Estilos modulares

public/
├── fonts/
└── images/
```

## Requisitos

- Node.js 18.18 o superior
- npm

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Scripts

| Comando         | Descripción              |
| --------------- | ------------------------ |
| `npm run dev`   | Servidor de desarrollo   |
| `npm run build` | Build de producción      |
| `npm run start` | Servidor de producción   |
| `npm run lint`  | Linter con ESLint        |

## Licencia

Proyecto privado — © Nexcor
