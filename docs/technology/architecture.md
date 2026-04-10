# Technology Architecture

## Overview

The Startup Template uses a modern, cloud-native architecture designed for scalability and developer productivity.

## Tech Stack

### Core
- **Runtime**: Node.js 22+
- **Language**: TypeScript 5
- **Framework**: Express.js
- **Database**: PostgreSQL 15
- **Cache**: Redis

### Optional Integrations
- **Workflow Engine**: Temporal.io
- **AI/ML**: LangChain, OpenAI
- **Search**: Meilisearch

## Architecture Diagram

```
┌─────────────┐     ┌─────────────┐
│   Client    │────▶│  API Server │
└─────────────┘     └──────┬──────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
        ┌─────▼─────┐ ┌────▼────┐ ┌────▼────┐
        │ PostgreSQL│ │  Redis  │ │Temporal │
        └───────────┘ └─────────┘ └─────────┘
```

## Directory Structure

```
startup-template/
├── apps/
│   └── api/              # Main API application
│       ├── src/
│       │   ├── routes/   # Express routes
│       │   ├── services/ # Business logic
│       │   ├── models/   # Data models
│       │   └── config.ts # Configuration
│       └── package.json
├── packages/             # Shared code
│   ├── components/      # Reusable components
│   ├── schemas/         # Zod schemas
│   └── utils/           # Utilities
├── docker/              # Docker configurations
└── docs/                # Documentation
```

## Configuration

All configuration is managed via environment variables. See `.env.requirements` for all available options.

## Security

- API key authentication
- CORS protection
- Input validation with Zod
- SQL injection prevention via parameterized queries

## Performance

- Redis caching for frequently accessed data
- Connection pooling for PostgreSQL
- Request compression

## Deployment

The template deploys to Coolify with:
- Docker containers
- Automatic health checks
- Rolling updates
