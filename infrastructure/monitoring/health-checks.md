# Health Check Contract

`GET /api/v1/health` returns HTTP 200 with:

```json
{ "status": "ok", "service": "planora-api", "timestamp": "2026-12-29T00:00:00.000Z" }
```

Every response includes `X-Correlation-Id`. Container health checks in `infrastructure/docker/docker-compose.dev.yml` call this endpoint. Database readiness and dependent service checks will be added when Prisma is wired into the API in Stage 2; current health check reports process availability only.
