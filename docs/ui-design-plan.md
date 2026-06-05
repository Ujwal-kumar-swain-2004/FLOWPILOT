# UI Design Plan

## Experience model

The interface uses a persistent left rail, a compact contextual header, and a
content canvas. The dashboard is an execution cockpit rather than a collection
of generic statistic cards.

## Visual system

- **Foundation:** near-black neutral canvas with a cool blue undertone.
- **Surfaces:** layered graphite panels, quiet borders, selective backdrop blur.
- **Accent:** electric indigo for primary actions; mint for completed work;
  amber for deadlines; rose for blockers.
- **Typography:** Inter for interface text and Geist Mono for identifiers and
  metrics.
- **Radius:** 12px controls, 16px cards, 20px feature panels.
- **Motion:** 160-240ms spring-like transitions; respect reduced motion.
- **Density:** compact navigation and board cards, generous dashboard spacing.

## Navigation

Primary: Overview, My Day, Projects, Board, Sprints, Goals, Habits, Analytics.

Secondary footer: search command, settings, profile.

Mobile: collapsible sheet navigation with persistent quick capture.

## Key screens

### Authentication

Split composition with concise product proof on the left and a focused,
accessible form on the right. Inline validation, password visibility, and
clear loading states.

### Overview

Greeting and date, Top 3 focus panel, productivity score, weekly completion
chart, active projects, upcoming deadlines, and habit pulse.

### My Day

Top 3 slots, task inbox, quick capture, due/overdue groups, and today habit
check-in. Dragging is enhanced behavior; keyboard controls remain available.

### Project detail

Project health header, progress, milestone status, active sprint, scoped
navigation, recent work, and risk callouts.

### Kanban

Four horizontal status columns with item count and point totals. Work item cards
show type, project key, priority, estimate, and deadline. Board remains
horizontally scrollable on narrow viewports.

### Analytics

Time-range controls and explainable metrics: completion trend, project velocity,
goal rate, and a 12-week activity heatmap. Empty states teach users how a metric
is generated.

## Accessibility

- WCAG AA contrast for text and interactive states.
- Visible focus rings and complete keyboard navigation.
- Semantic heading order and native controls where possible.
- Charts include summaries and tooltips; color is never the only signal.
- Motion can be disabled using `prefers-reduced-motion`.

