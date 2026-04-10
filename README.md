# Startup Template

A production-ready template for launching AI-native startups using the Startup Factory framework.

## 🚀 Quick Start

```bash
# Clone the template
git clone https://github.com/nanachichan3/startup-template.git my-startup
cd my-startup

# Install dependencies
npm install

# Start development environment
docker-compose up -d

# Copy environment variables
cp .env.requirements .env
```

## 📦 What's Included

### Core Structure
```
startup-template/
├── apps/                  # Application code
│   └── api/              # Express/Fastify API server
├── packages/             # Shared packages
│   ├── components/       # Reusable UI/components
│   ├── configurations/   # Environment configs
│   ├── schemas/          # Zod/TypeScript schemas
│   └── utils/            # Utility functions
├── docker/               # Docker configurations
├── docs/                 # Documentation
│   ├── business_stages/  # Business lifecycle docs
│   ├── growth/          # Growth strategies
│   ├── operations/      # Operations playbooks
│   └── technology/      # Tech architecture docs
└── internals/           # Internal tooling
    ├── content-studio/  # Content generation
    └── infrastructure/  # IaC definitions
```

### Pre-configured Services
- **API Server**: Express.js with TypeScript
- **Database**: PostgreSQL 15
- **Cache**: Redis
- **Temporal**: Workflow orchestration (optional)
- **CI/CD**: GitHub Actions

## 🐳 Docker Services

| Service | Port | Description |
|---------|------|-------------|
| api | 3000 | Main API server |
| postgres | 5432 | PostgreSQL database |
| redis | 6379 | Redis cache |
| temporal | 7233 | Temporal workflow engine |

## 📋 Next Steps

1. **Configure environment**: Edit `.env` with your API keys
2. **Define your startup**: Edit `apps/api/src/startup.ts`
3. **Set up database**: Run migrations with `npm run db:migrate`
4. **Deploy**: Push to GitHub and connect to Coolify

## 🔧 Development

```bash
# Run in development mode
npm run dev

# Run tests
npm test

# Build for production
npm run build

# Lint code
npm run lint
```

## 📚 Documentation

- [Quick Start Guide](./docs/quick-start.md)
- [Technology Stack](./docs/technology/)
- [Business Stages](./docs/business_stages/)
- [Growth Playbook](./docs/growth/)

## License

MIT © Yev Rachkovan
