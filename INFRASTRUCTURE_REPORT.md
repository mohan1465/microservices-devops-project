# Infrastructure Report
## Mohan M | ArcByte Academy | 2026

---

## Service Status

| Service | Purpose | Port | Status |
|---|---|---|---|
| Frontend | User Interface | 3000 | Running |
| Backend API | REST API | 5000 | Running |
| MongoDB | Database | 27017 | Running |
| Nginx | Reverse Proxy | 80 | Running |
| Portainer | Container Management | 9000 | Running |
| Prometheus | Metrics Collection | 9090 | Running |
| Grafana | Visualization | 3002 | Running |
| Loki | Log Aggregation | 3100 | Running |
| Uptime Kuma | Uptime Monitoring | 3001 | Running |

---

## Architecture Overview

All services run as Docker containers connected via a private bridge network called microservices-net.

Flow:
User -> Nginx (Port 80) -> Frontend (Port 3000)
User -> Nginx (Port 80) -> Backend API (Port 5000)
Backend API -> MongoDB (Port 27017)

---

## CI/CD Pipeline

Tool: GitHub Actions
Trigger: Push to main branch
Steps:
1. Checkout code
2. Install dependencies
3. Build Docker images
4. Deploy containers
5. Health check

---

## Monitoring Setup

- Prometheus collects metrics every 15 seconds
- Grafana visualizes metrics on dashboard
- Uptime Kuma monitors service availability
- Loki aggregates all container logs

---

## Security Setup

- Nginx reverse proxy hides internal ports
- Docker network isolates containers
- Environment variables for sensitive data
- Container restart policies configured

---

## Backup Setup

- Automated backup script in scripts/backup.sh
- Creates compressed tar.gz archive
- Timestamped backup files
- Can be scheduled with cron

---

## Author
Mohan M | ArcByte Academy Internship | 2026
