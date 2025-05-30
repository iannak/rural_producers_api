#!/bin/bash

echo "🚀 Iniciando Rural Producers API (modo limpo)"

# Verificar Docker
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker não está rodando"
    exit 1
fi

# Corrigir erro de build
echo "🔧 Corrigindo problemas de build..."
./scripts/fix-build-error.sh

# Verificar se .env existe
if [ ! -f .env ]; then
    echo "📝 Criando arquivo .env..."
    cat > .env << 'EOF'
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=rural_db
DATABASE_HOST=postgres
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=rural_db
DATABASE_URL=postgres://postgres:postgres@postgres:5432/rural_db
EOF
fi

# Build e iniciar
echo "🚀 Construindo e iniciando containers..."
docker-compose up --build -d

# Aguardar inicialização
echo "⏳ Aguardando inicialização (30s)..."
sleep 30

# Verificar status
echo "📊 Status dos containers:"
docker-compose ps

# Verificar se API está respondendo
echo "🔍 Testando API..."
if curl -s http://localhost:3000/api/dashboard > /dev/null 2>&1; then
    echo "✅ API está funcionando!"
    echo "🌐 Acesse: http://localhost:3000/api/docs"
else
    echo "⚠️  API ainda não está respondendo. Aguarde mais um pouco..."
    echo "📋 Para ver logs: docker-compose logs -f api"
fi

echo ""
echo "🎉 Processo concluído!"
echo "📍 API: http://localhost:3000/api"
echo "📚 Swagger: http://localhost:3000/api/docs"
echo "📊 Dashboard: http://localhost:3000/api/dashboard"
