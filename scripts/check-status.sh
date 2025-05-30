#!/bin/bash

echo "📊 Status do Rural Producers API"
echo "================================"

# Verificar containers
echo "🐳 Containers:"
docker-compose ps

echo ""
echo "🔍 Health Checks:"

# PostgreSQL
if docker exec rural_producers_db pg_isready -U postgres > /dev/null 2>&1; then
    echo "✅ PostgreSQL: Saudável"
else
    echo "❌ PostgreSQL: Com problemas"
fi

# API
if curl -s http://localhost:3000/api/dashboard > /dev/null 2>&1; then
    echo "✅ API: Respondendo"
else
    echo "❌ API: Não responde"
fi

echo ""
echo "📋 Logs recentes:"
echo "--- PostgreSQL ---"
docker-compose logs postgres | tail -5

echo "--- API ---"
docker-compose logs api | tail -5

echo ""
echo "🔗 Links úteis:"
echo "  API: http://localhost:3000"
echo "  Swagger: http://localhost:3000/api/docs"
echo "  Dashboard: http://localhost:3000/api/dashboard"
