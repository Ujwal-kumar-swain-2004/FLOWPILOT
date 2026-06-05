# FlowPilot

Personal Productivity + Software Project Execution Platform.

FlowPilot is a dark-first SaaS application for developers, students, solo
founders, and freelancers who want personal focus and software delivery in one
workspace.

## Repository

- `frontend/` - React 19, TypeScript, Vite, Tailwind CSS
- `backend/` - Java 21, Spring Boot 3 modular monolith
- `docs/` - product, architecture, data, and interface design
- `compose.yaml` - local PostgreSQL and Redis services

## Quick start

```bash
docker compose up -d
cd backend && mvn spring-boot:run
cd frontend && npm install && npm run dev
```

Local services use these ports:

- Frontend: `http://localhost:5174`
- Backend API: `http://localhost:8090`
- PostgreSQL: `localhost:5433` (Docker container port `5432`)
- Redis: `localhost:6380` (Docker container port `6379`)

PostgreSQL and Redis do not need to be installed locally. Docker Compose runs
both services, and the backend connects to PostgreSQL through port `5433`.

Create an account from the registration screen on first run.

## Documentation

- [Product vision](docs/product-vision.md)
- [System architecture](docs/system-architecture.md)
- [Database schema](docs/database-schema.md)
- [UI design plan](docs/ui-design-plan.md)
- [Folder structure](docs/folder-structure.md)
