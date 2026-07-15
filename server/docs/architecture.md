# TaskFlow Architecture

## Backend Stack

- Fastify
- TypeScript
- Prisma ORM
- PostgreSQL
- Docker
- Zod
- Swagger

---

# High Level Architecture

User
│
├── WorkspaceMember
│ │
│ ▼
│ Workspace
│ │
│ ▼
│ Project
│ │
│ ▼
│ Board
│ │
│ ▼
│ Column
│ │
│ ▼
│ Task
│ │
│ ├── Comment
│ ├── Label
│ ├── Activity
│ └── TaskAssignee

---

## Principles

- Repository Pattern
- Service Layer
- Controller Layer
- JWT Authentication
- Role Based Access
- REST API
- One responsibility per module

---

## Workspace Roles

- OWNER
- ADMIN
- MEMBER

---

## Task Priorities

- LOW
- MEDIUM
- HIGH
- URGENT
