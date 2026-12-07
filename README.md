# DaBiSync Web

DaBiSync Web is a professional dashboard frontend for monitoring customer integrations and synchronization jobs.

Backend repository: [moysesemanuel/dabisync-api](https://github.com/moysesemanuel/dabisync-api)

## Stack

- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui-style components
- TanStack Query
- React Hook Form
- Zod
- Yarn

## Getting Started

Create a local environment file:

```bash
cp .env.example .env.local
```

Install dependencies:

```bash
yarn install
```

Run the development server:

```bash
yarn dev
```

The app runs on `http://localhost:3002` by default. The backend API is expected at:

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1
```

## MVP Features

- Dashboard summary for customers, integrations and sync status health
- Customers list, create, edit and soft delete actions
- Integrations list
- Platform courses list and sandbox course sync
- Identity course enrollment create, list, sync and reprocess actions
- Integration logs
- Sync status by customer
- Sync customer with all integrations
- Sync customer with one integration
- Reprocess failed or pending sync jobs
- Loading, empty and error states
- Visual status badges for `PENDING`, `SUCCESS` and `FAILED`

## API Layer

All backend calls are centralized in `src/lib/api/client.ts`. If the backend Swagger uses different route names, update that file without changing the UI pages.

The frontend uses:

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1
```

The courses/enrollments area consumes the API routes for identities, platforms, platform courses, course enrollments and enrollment sync.

## Scripts

```bash
yarn dev
yarn build
yarn start
yarn typecheck
```
