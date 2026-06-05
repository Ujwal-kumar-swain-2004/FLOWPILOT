# Database Schema

## ER diagram

```mermaid
erDiagram
    USERS ||--o{ PERSONAL_TASKS : owns
    USERS ||--o{ GOALS : owns
    USERS ||--o{ HABITS : tracks
    USERS ||--o{ PROJECTS : owns
    PERSONAL_TASKS ||--o| DAILY_FOCUS : selected_as
    GOALS ||--o{ GOAL_MILESTONES : contains
    HABITS ||--o{ HABIT_ENTRIES : records
    PROJECTS ||--o{ WORK_ITEMS : contains
    PROJECTS ||--o{ SPRINTS : plans
    PROJECTS ||--o{ PROJECT_MILESTONES : targets
    SPRINTS ||--o{ WORK_ITEMS : schedules
    PROJECT_MILESTONES ||--o{ WORK_ITEMS : groups
    WORK_ITEMS ||--o{ WORK_ITEM_STATUS_EVENTS : changes
```

## Tables

### `users`

`id UUID PK`, `email VARCHAR(254) UNIQUE`, `password_hash VARCHAR(255)`,
`display_name VARCHAR(100)`, `timezone VARCHAR(60)`, `created_at TIMESTAMPTZ`,
`updated_at TIMESTAMPTZ`

### `personal_tasks`

`id UUID PK`, `user_id UUID FK`, `title VARCHAR(180)`, `description TEXT`,
`status VARCHAR(30)`, `priority VARCHAR(20)`, `due_date DATE`,
`completed_at TIMESTAMPTZ`, audit timestamps

### `daily_focus`

`id UUID PK`, `user_id UUID FK`, `task_id UUID FK`, `focus_date DATE`,
`position SMALLINT`, unique `(user_id, focus_date, position)`, unique
`(user_id, focus_date, task_id)`

### `goals` and `goal_milestones`

Goals hold title, description, target date, status, and progress. Milestones
belong to a goal and hold title, target date, completion state, and position.

### `habits` and `habit_entries`

Habits define title, cadence, target count, and active state. Entries store one
date and completion count. Unique `(habit_id, entry_date)`.

### `projects`

`id UUID PK`, `user_id UUID FK`, `key VARCHAR(8)`, `name VARCHAR(120)`,
`description TEXT`, `status VARCHAR(30)`, `color VARCHAR(12)`, `target_date
DATE`, audit timestamps; unique `(user_id, key)`.

### `work_items`

Shared project execution entity with `type` (`EPIC`, `FEATURE`, `TASK`, `BUG`),
human sequence number, title, description, status, priority, estimate points,
sprint and milestone references, rank, due date, and completion timestamp.

### `sprints`

Project-scoped sprint with name, goal, status, start date, end date, and
capacity points. Only one active sprint per project is enforced by service
logic.

### `project_milestones`

Project release target with name, description, target date, status.

### `work_item_status_events`

Append-only status transitions used for cycle time, throughput, and velocity
analytics.

## Index strategy

- Owner and state indexes: `(user_id, status)`.
- Planning indexes: `(project_id, status, rank)` and `(sprint_id, status)`.
- Calendar indexes: due and target dates.
- Analytics index: `(work_item_id, occurred_at)`.
- Foreign keys are indexed explicitly where PostgreSQL does not add one.

