# Golden Ratio Face Analysis

An AI-powered web application that analyzes facial proportions against the golden ratio (φ = 1.618). Users can capture a photo with their camera or upload an image to receive a detailed score and breakdown of how closely their facial features align with the golden ratio.

## Features

- **Live camera capture** — take a photo directly in the browser
- **Image upload** — drag-and-drop or select an image file
- **468-point face detection** — powered by MediaPipe FaceMesh (runs entirely client-side)
- **Golden ratio scoring** — measures face height/width, eye spacing, nose width, mouth width, and facial thirds
- **Visual overlay** — canvas-rendered landmarks and measurement lines
- **Detailed breakdowns** — expandable cards showing each measurement's ratio, deviation, and score
- **Animated results** — smooth score reveal with progress indicators
- **Dark/light theme** — full theme support

## Tech Stack

### Frontend
- React 18 + TypeScript (Vite)
- Tailwind CSS + Radix UI + shadcn/ui
- Framer Motion for animations
- TanStack Query for data fetching
- Wouter for routing
- MediaPipe FaceMesh (CDN, WebAssembly + WebGL)

### Backend
- Express.js + TypeScript
- Multer for image uploads (10 MB limit; JPEG, PNG, WebP, GIF accepted)
- Sharp for image optimization (resized to 800×800, converted to JPEG at 85% quality)
- Drizzle ORM + Zod for schema definition and validation
- In-memory storage (PostgreSQL-ready via Drizzle)

## Requirements

- **Node.js** 20+
- **npm** 10+
- **PostgreSQL** (optional — required only if you want persistent storage; set `DATABASE_URL` env var)

All Node.js dependencies are listed in `package.json`.

## Getting Started

### Install dependencies

```bash
npm install
```

### Run in development

```bash
npm run dev
```

The app starts on **http://localhost:5000** (both API and frontend served from the same port).

### Build for production

```bash
npm run build
npm start
```

The build outputs to `dist/`:
- `dist/public/` — compiled frontend assets
- `dist/index.cjs` — bundled Express server

### Type checking

```bash
npm run check
```

### Database migrations (if using PostgreSQL)

Set `DATABASE_URL` in your environment, then:

```bash
npm run db:push
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/upload` | Upload and optimize an image. Returns base64-encoded result. |
| `POST` | `/api/analysis` | Save a completed analysis result. |
| `GET` | `/api/analysis/:id` | Retrieve a single analysis by ID. |
| `GET` | `/api/analyses?limit=N` | Retrieve the N most recent analyses (default: 10). |
| `GET` | `/api/health` | Health check — returns `{ status: "healthy", timestamp }`. |

### Upload request

`Content-Type: multipart/form-data` with field name `image`.

### Analysis result schema

```json
{
  "id": "string",
  "overallScore": 0,
  "verdict": "excellent | good | average | below_average",
  "measurements": [
    {
      "name": "string",
      "description": "string",
      "pixelValueA": 0,
      "pixelValueB": 0,
      "formula": "string",
      "calculatedRatio": 0,
      "goldenRatio": 1.618,
      "deviation": 0,
      "score": 0
    }
  ],
  "analyzedAt": "ISO 8601 string",
  "imageDataUrl": "optional base64 string"
}
```

## Scoring

Each measurement compares a facial ratio to φ = 1.618 using deviation-based scoring (0–100):

| Verdict | Score range |
|---------|-------------|
| Excellent | ≥ 90 |
| Good | 75 – 89 |
| Average | 60 – 74 |
| Below Average | < 60 |

## Project Structure

```
├── client/          # React frontend (Vite)
│   └── src/
│       └── pages/   # home.tsx, not-found.tsx
├── server/          # Express backend
│   ├── index.ts     # Server entry point
│   ├── routes.ts    # API route handlers
│   ├── storage.ts   # Storage interface + in-memory implementation
│   ├── db.ts        # Drizzle database connection
│   └── static.ts    # Production static file serving
├── shared/          # Shared types used by both client and server
│   └── schema.ts    # Drizzle table definitions + Zod schemas
├── script/          # Build scripts
└── uploads/         # Temp upload directory (auto-created)
```

## License

MIT
