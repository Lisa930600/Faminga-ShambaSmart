# Faminga ShambaSmart

## Tagline

Farm Maps. Better Decisions.

## Overview

Faminga ShambaSmart is a geospatial decision-support web application designed to help farmers make informed decisions using satellite imagery, GIS, AI, and IoT.

## Current Status

- Product Requirements Document completed
- MVP web application scaffold implemented
- Deterministic local mock adapters for satellite, NDVI, AI recommendations, sensors, reports, and notifications
- Live Supabase, Copernicus, and OpenAI credentials to be connected after project provisioning

## Technology

- Next.js App Router
- React
- TypeScript
- Tailwind CSS and shadcn-style components
- Supabase Auth and PostgreSQL/PostGIS
- Copernicus Data Space API adapter
- Deterministic local AI mock for this pass
- Leaflet and OpenStreetMap
- Recharts

## Local Development

```bash
pnpm install
pnpm dev
```

The app runs in local demo mode when Supabase and external API credentials are absent.

Copy `.env.example` to `.env.local` when live integrations are ready:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=
COPERNICUS_CLIENT_ID=
COPERNICUS_CLIENT_SECRET=
SENSOR_INGEST_TOKEN=
```

Live OpenAI wiring is intentionally deferred for a later credentialed pass.

## Quality Gates

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Database

The Supabase/PostGIS migration lives at:

`supabase/migrations/202607020001_shambasmart_mvp_schema.sql`

It includes explicit Data API grants, RLS, PostGIS geometry storage, and indexes for farm, boundary, sensor, NDVI, recommendation, notification, and report workflows.
