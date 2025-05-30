#!/bin/bash

echo "🔄 Resetando projeto completo..."

# Parar todos os containers
echo "⏹️  Parando containers..."
docker-compose down -v

# Remover imagens antigas (opcional)
echo "🗑️  Removendo imagens antigas..."
docker rmi rural-producers-api_api 2>/dev/null || true

# Limpar volumes órfãos
echo "🧹 Limpando volumes órfãos..."
docker volume prune -f

# Limpar cache do Docker
echo "🧽 Limpando cache do Docker..."
docker system prune -f

# Reconstruir e iniciar
echo "🔨 Reconstruindo e iniciando..."
docker-compose build --no-cache
docker-compose up -d

echo "✅ Reset completo finalizado!"
echo "📋 Para acompanhar os logs: docker-compose logs -f"
