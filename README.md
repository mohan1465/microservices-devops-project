# 🚀 Microservices DevOps Project

CI/CD Pipeline with Dockerized Microservices, Monitoring, Logging, and Automated Deployment

**Mohan M | ArcByte Academy Internship | 2026**

---

## 🏗 Architecture

| Service | Purpose | Port |
|---|---|---|
| Frontend | React UI | 3000 |
| Backend API | Node.js REST API | 5000 |
| MongoDB | Database | 27017 |
| Nginx | Reverse Proxy | 80 |
| Portainer | Container Management | 9000 |
| Prometheus | Metrics | 9090 |
| Grafana | Dashboard | 3002 |
| Loki | Log Aggregation | 3100 |
| Uptime Kuma | Monitoring | 3001 |

---

## 🚀 Quick Start

### 1. Clone Repository
git clone https://github.com/mohan1465/microservices-devops-project.git
cd microservices-devops-project

### 2. Start All Services
docker compose up -d

### 3. Access Services
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api/health
- Portainer: http://localhost:9000
- Grafana: http://localhost:3002
- Uptime Kuma: http://localhost:3001
- Prometheus: http://localhost:9090

---

## 📁 Project Structure

microservices-devops-project/
├── frontend/          # React Frontend App
├── backend/           # Node.js Backend API
├── nginx/             # Reverse Proxy Config
├── monitoring/        # Prometheus Config
├── scripts/           # Backup Scripts
├── .github/workflows/ # CI/CD Pipeline
├── docker-compose.yml # All Services
└── README.md          # Documentation

---

## 🔄 CI/CD Pipeline

Automated using GitHub Actions:
- Push code to main branch
- GitHub Actions triggers automatically
- Builds Docker images
- Deploys all containers
- Health checks run automatically

---

## 🛠 Tech Stack

- Docker and Docker Compose
- Node.js and Express
- MongoDB
- Nginx
- GitHub Actions
- Prometheus and Grafana
- Loki
- Portainer
- Uptime Kuma

---

## 👨‍💻 Author

Mohan M | ArcByte Academy | 2026
