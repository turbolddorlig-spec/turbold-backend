# Cloud.mn Backend + Postgres + Nginx Starter

This scaffold runs:
- Postgres (no public port)
- API (Express + TypeScript)
- Nginx (serves CRA build from ./web-build, proxies /api to backend)

## Quick Start (Local or Cloud.mn)

1) Put your CRA build output into `./web-build/`
   - From your frontend project: `npm run build`
   - Copy the contents of `build/` into `./web-build/`

2) (Optional) Copy `./api/.env.example` to `./api/.env` and adjust.

3) Launch:
```bash
docker compose up -d --build
```

4) Open:
- Web: http://<server-ip>/
- API health: http://<server-ip>/health
- Todos: GET http://<server-ip>/api/todos

## Notes
- Database schema initializes automatically from `./db/init/01_init.sql` on first start.
- For production, keep port 80/443 open; do NOT expose DB port.
- To enable HTTPS, use a reverse proxy with Let's Encrypt (certbot) or terminate TLS in front of this Nginx.
