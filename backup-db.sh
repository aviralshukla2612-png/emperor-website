#!/bin/bash
set -e

BACKUP_DIR="/home/emperor-website/backups"
TIMESTAMP=$(date +"%Y-%m-%d_%H-%M-%S")
mkdir -p "$BACKUP_DIR"

echo "Backing up emperor_db..."
docker exec emperor-postgres pg_dump -U emperor_admin emperor_db | gzip > "$BACKUP_DIR/emperor_db_$TIMESTAMP.sql.gz"

# Keep only last 14 days of backups
find "$BACKUP_DIR" -name "emperor_db_*.sql.gz" -mtime +14 -delete

echo "Backup saved: $BACKUP_DIR/emperor_db_$TIMESTAMP.sql.gz"
