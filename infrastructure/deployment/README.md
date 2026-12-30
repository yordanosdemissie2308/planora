# Infrastructure Layout

- `docker/Dockerfile.api`: builds and runs `@planora/api` as non-root Node 24 process.
- `docker/Dockerfile.web`: parameterized static web build (`APP_NAME`) served by nginx.
- `docker/docker-compose.dev.yml`: local PostgreSQL + API + web-client with health checks and required environment variables.
- `deployment/`: see `docs/deployment/workflow.md` for release gates.
- `monitoring/health-checks.md`: health endpoint contract.

No live infrastructure has been provisioned or deployed.
