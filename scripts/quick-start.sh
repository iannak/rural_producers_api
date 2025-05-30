#!/bin/bash

echo "⚡ Início rápido - Rural Producers API"

# Verificar Docker
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker não está rodando"
    exit 1
fi

# Parar containers existentes
echo "🛑 Parando containers existentes..."
docker-compose down 2>/dev/null || true

# Verificar .env
if [ ! -f .env ]; then
    echo "📝 Criando .env..."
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

# Validar docker-compose.yml
echo "✅ Validando docker-compose.yml..."
if ! docker-compose config > /dev/null 2>&1; then
    echo "❌ Erro no docker-compose.yml"
    docker-compose config
    exit 1
fi

# Iniciar
echo "🚀 Iniciando containers..."
docker-compose up --build -d

# Aguardar e verificar
echo "⏳ Aguardando inicialização (60s)..."
sleep 60

echo "📊 Status:"
docker-compose ps

echo ""
echo "🎉 Pronto!"
echo "🌐 API: http://localhost:3000"
echo "📚 Docs: http://localhost:3000/api/docs"
