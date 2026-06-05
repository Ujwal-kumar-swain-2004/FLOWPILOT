# System Architecture

## Topology

```mermaid
flowchart LR
    Browser[React SPA] -->|HTTPS / JSON| API[Spring Boot API]
    API --> Auth[Identity Module]
    API --> Productivity[Productivity Module]
    API --> Projects[Projects Module]
    API --> Analytics[Analytics Module]
    Auth --> DB[(PostgreSQL)]
    Productivity --> DB
    Projects --> DB
    Analytics --> DB
    API -. cache / rate limits .-> Redis[(Redis)]
```

## Modular monolith

The backend ships as one deployable Spring Boot application. Each business
module owns its entities, repositories, services, controllers, DTOs, and
mapping. Modules communicate through public application services and immutable
records, not through another module's repositories.

| Module | Responsibility |
| --- | --- |
| identity | Registration, login, JWT, profile, current user |
| productivity | Personal tasks, Daily Focus, goals, habits |
| projects | Projects, work items, sprints, milestones, kanban |
| analytics | Read models and derived execution metrics |
| shared | Security primitives, errors, time, pagination |

## Request flow

```mermaid
sequenceDiagram
    participant UI as React UI
    participant C as REST Controller
    participant S as Application Service
    participant R as Repository
    participant P as PostgreSQL
    UI->>C: Bearer JWT + request DTO
    C->>S: validated command
    S->>R: scoped query with userId
    R->>P: SQL
    P-->>R: row(s)
    R-->>S: entities
    S-->>C: response DTO
    C-->>UI: JSON
```

## Security

- BCrypt password hashes; passwords never appear in response models.
- Short-lived signed access JWTs with user id and email claims.
- Stateless Spring Security filter chain.
- Every domain query is scoped by authenticated user id.
- CORS allow-list configured by environment.
- Bean Validation at the HTTP boundary and database constraints underneath.
- Generic authentication errors to prevent account enumeration.

## API conventions

- Base path: `/api/v1`
- JSON uses camelCase and ISO-8601 timestamps.
- Errors use a stable `code`, human-readable `message`, `timestamp`, and field
  validation map.
- Mutations return the updated resource.
- Dashboard and analytics endpoints return purpose-built read models to avoid
  frontend request waterfalls.

## Deployment

The frontend can be deployed to a static edge host. The Spring Boot container
and PostgreSQL run in a single region. Redis is optional in V1 and reserved for
rate limiting and short-lived aggregate caches.

