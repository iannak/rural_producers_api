#!/bin/bash

echo "🔧 Corrigindo erro de build..."

# Parar containers
echo "⏹️  Parando containers..."
docker-compose down

# Remover diretório dist local se existir
echo "🗑️  Removendo diretório dist local..."
rm -rf dist/

# Limpar volumes do Docker
echo "🧹 Limpando volumes..."
docker volume prune -f

# Limpar cache do Docker
echo "🧽 Limpando cache do Docker..."
docker system prune -f

echo "✅ Limpeza concluída!"
