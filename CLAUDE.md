# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Earth Pulse is a real-time Earth observation dashboard built with Next.js 16 (App Router), TypeScript, and Tailwind CSS 4. It aggregates data from NASA APOD, USGS Earthquakes, ISS Location, and NASA EPIC APIs into a dark-themed responsive dashboard.

## Common Commands

```bash
# Development
pnpm dev              # Start dev server (Turbopack)
pnpm build            # Production build
pnpm start            # Start production server
pnpm lint             # Run ESLint
```

## Architecture

- **API Proxy Pattern**: All external API calls go through Next.js API routes (`src/app/api/`) to avoid CORS issues and enable server-side caching via `next.revalidate`. Components never call external APIs directly.
- **Data Fetching**: Client components use `@tanstack/react-query` with `useQuery` to fetch from internal API routes. Each component manages its own data lifecycle (loading, error, refetch intervals).
- **Caching Strategy**: APOD (1hr), Earthquakes (5min), ISS (no cache, force-dynamic), EPIC (2hr). Set via `next.revalidate` in fetch options within API routes.
- **Environment**: `NASA_API_KEY` in `.env.local` (falls back to `DEMO_KEY`). No other secrets required.

## Key Conventions

- All UI components are client components (`"use client"`) using react-query for data fetching
- API routes export `async function GET()` following App Router conventions
- Types are centralized in `src/lib/types.ts`
- Dark theme uses Tailwind: bg-gray-950 (base), bg-gray-900 (cards), border-gray-800
- Icons from `lucide-react`
