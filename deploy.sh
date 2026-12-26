#!/bin/bash
set -e

APP_DIR="/home/emperor-website"
REPO_URL="https://github.com/aviralshukla2612-png/emperor-website.git"
BRANCH="main"

echo "=== Deploying Emperor Smart Solutions ==="

if [ ! -d "$APP_DIR/.git" ]; then
  echo "Cloning repository into $APP_DIR..."
  git clone -b "$BRANCH" "$REPO_URL" "$APP_DIR"
  cd "$APP_DIR"
else
  echo "Pulling latest changes from $BRANCH..."
  cd "$APP_DIR"
  git fetch origin
  git reset --hard "origin/$BRANCH"
fi

echo "Building and starting Docker containers..."
docker compose up -d --build

GATEWAY_NET=$(docker inspect melayurveda_gateway_prod -f '{{range $k,$v := .NetworkSettings.Networks}}{{$k}}{{end}}' 2>/dev/null || true)
if [ -n "$GATEWAY_NET" ]; then
  docker network connect "$GATEWAY_NET" emperor-website 2>/dev/null || true
  docker network connect "$GATEWAY_NET" emperor-backend 2>/dev/null || true
fi

echo "Cleaning up unused Docker images..."
docker image prune -f

echo "=== Deployment Complete! App running on port 3000 ==="
