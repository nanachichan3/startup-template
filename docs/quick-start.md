# Quick Start Guide

This guide will help you launch your startup in under 5 minutes using the Startup Template.

## Prerequisites

- Node.js 22+
- Docker & Docker Compose
- Git

## Step 1: Clone the Template

```bash
git clone https://github.com/nanachichan3/startup-template.git my-startup
cd my-startup
```

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Configure Environment

```bash
cp .env.requirements .env
```

Edit `.env` with your configuration:

```env
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/startup_factory
REDIS_URL=redis://localhost:6379
```

## Step 4: Start Services

```bash
docker-compose up -d
```

This starts:
- PostgreSQL (port 5432)
- Redis (port 6379)

## Step 5: Run the API

```bash
npm run dev
```

The API is now running at `http://localhost:3000`.

## Step 6: Create Your First Startup

```bash
curl -X POST http://localhost:3000/api/startups \
  -H "Content-Type: application/json" \
  -d '{"name": "My AI Startup", "description": "An AI-powered solution"}'
```

## Next Steps

- Read the [Technology Docs](./technology/)
- Learn about the [Business Stages](./business_stages/)
- Set up [CI/CD](./.github/workflows/ci.yml)

## Troubleshooting

### Port already in use
```bash
# Find and kill the process
lsof -i :3000
kill -9 <PID>
```

### Database connection failed
```bash
# Ensure PostgreSQL is running
docker-compose ps postgres
docker-compose logs postgres
```

### Need help?
Open an issue on GitHub or contact the Startup Factory team.
