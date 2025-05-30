#!/bin/bash

echo "🔧 Corrigindo problemas do PostgreSQL..."

# Parar todos os containers
echo "⏹️  Parando containers..."
docker-compose down

# Verificar se há PostgreSQL local rodando
echo "🔍 Verificando PostgreSQL local..."
if pgrep -x "postgres" > /dev/null; then
    echo "⚠️  PostgreSQL local detectado. Parando..."
    sudo systemctl stop postgresql 2>/dev/null || brew services stop postgresql 2>/dev/null || true
fi

# Verificar porta 5432
echo "🔍 Verificando porta 5432..."
if lsof -Pi :5432 -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo "⚠️  Porta 5432 em uso. Liberando..."
    sudo kill -9 $(lsof -t -i:5432) 2>/dev/null || true
fi

# Remover volumes antigos
echo "🗑️  Removendo volumes antigos..."
docker volume rm rural-producers-api_postgres_data 2>/dev/null || true

# Limpar cache do Docker
echo "🧹 Limpando cache..."
docker system prune -f

# Verificar arquivo .env
echo "📋 Verificando arquivo .env..."
if [ ! -f .env ]; then
    echo "❌ Arquivo .env não encontrado. Criando..."
    cat > .env << EOF
# PostgreSQL
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=rural_db

# API
DATABASE_HOST=postgres
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=rural_db
DATABASE_URL=postgres://postgres:postgres@postgres:5432/rural_db
EOF
fi

echo "✅ Correções aplicadas!"
echo "🚀 Agora execute: docker-compose up --build -d"
