#!/bin/bash
# deploy.sh

echo "Starting deployment..."

echo "Pulling latest changes..."
git pull origin main

echo "Stopping existing containers..."
docker-compose down

echo "Removing old images..."
docker-compose build --no-cache

echo "Starting new containers..."
docker-compose up -d

echo "Deployment completed!"
echo "Container status:"
docker-compose ps

echo "Container logs (last 10 lines):"
docker-compose logs --tail=10 frontend