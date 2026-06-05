# Folder Structure

```text
FlowPilot/
├── backend/
│   ├── pom.xml
│   └── src/
│       ├── main/java/com/flowpilot/
│       │   ├── FlowPilotApplication.java
│       │   ├── identity/
│       │   ├── productivity/
│       │   ├── projects/
│       │   ├── analytics/
│       │   └── shared/
│       ├── main/resources/
│       │   ├── application.yml
│       │   └── db/migration/
│       └── test/java/com/flowpilot/
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   └── layout/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── productivity/
│   │   │   ├── projects/
│   │   │   └── analytics/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── styles/
│   │   └── types/
│   ├── package.json
│   └── vite.config.ts
├── docs/
├── compose.yaml
└── README.md
```

The backend packages by business capability, then by technical role within each
capability. The frontend packages route-level behavior by feature while shared
visual primitives remain in `components/ui`.

