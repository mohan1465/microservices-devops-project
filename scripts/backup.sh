#!/bin/bash
# Backup Script — Mohan M — ArcByte Internship 2026

DATE=$(date +%Y-%m-%d_%H-%M-%S)
BACKUP_DIR="/backup"
PROJECT_DIR="/microservices-devops-project"

mkdir -p $BACKUP_DIR

echo "Starting backup at $DATE..."

tar -czf $BACKUP_DIR/backup_$DATE.tar.gz $PROJECT_DIR

echo "✅ Backup completed: backup_$DATE.tar.gz"
echo "✅ Saved to: $BACKUP_DIR"
