#!/bin/bash

echo "🚀 Iniciando projeto Rural Producers API..."

# Verificar se Docker está rodando
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker não está rodando. Inicie o Docker primeiro."
    exit 1
fi

# Verificar se arquivo .env existe
if [ ! -f .env ]; then
    echo "📝 Criando arquivo .env..."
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
    echo "✅ Arquivo .env criado!"
fi

# Aplicar correções
echo "🔧 Aplicando correções..."
./scripts/fix-postgres.sh

# Construir e iniciar
echo "🔨 Construindo e iniciando containers..."
docker-compose up --build -d

# Aguardar inicialização
echo "⏳ Aguardando inicialização completa..."
sleep 30

# Verificar status
echo "📊 Status dos containers:"
docker-compose ps

# Verificar logs
echo "📋 Últimos logs:"
docker-compose logs --tail=20

echo ""
echo "🎉 Projeto iniciado!"
echo "📍 API: http://localhost:3000"
echo "📚 Swagger: http://localhost:3000/api/docs"
echo "🗄️  PostgreSQL: localhost:5432"
echo ""
echo "📋 Comandos úteis:"
echo "  - Ver logs: docker-compose logs -f"
echo "  - Parar: docker-compose down"
echo "  - Reset: docker-compose down -v && docker-compose up --build -d"
