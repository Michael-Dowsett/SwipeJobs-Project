## Run locally

```bash
npm install
npm start
```

Open [http://localhost:4200](http://localhost:4200).

## Build

```bash
npm run build
```

Output is in `dist/swipejobs-matched-jobs/`.

## Tests

```bash
npm test
```

Runs the unit and component test suite with Karma and Jasmine.

## Tech stack

- **Angular 18** (standalone components, signals)
- **TypeScript**
- **Plain CSS** (component-scoped styles)

## Project layout

- `src/app/core/` – `ApiService`, `FormatService`, `WorkerJobsService`
- `src/app/types/` – Shared TypeScript types
- `src/app/components/` – `ProfileComponent`, `JobCardComponent`, `JobListComponent`
- `src/app/app.component.*` – Root component and layout