#!/bin/bash

echo "📋 Coletando logs de debug..."

echo "=== DOCKER COMPOSE STATUS ==="
docker-compose ps

echo -e "\n=== POSTGRES LOGS ==="
docker-compose logs postgres | tail -50

echo -e "\n=== API LOGS ==="
docker-compose logs api | tail -50

echo -e "\n=== DOCKER SYSTEM INFO ==="
docker system df

echo -e "\n=== NETWORK INFO ==="
docker network ls | grep rural

echo -e "\n=== VOLUME INFO ==="
docker volume ls | grep rural
