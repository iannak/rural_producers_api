#!/bin/bash

echo "🔧 Corrigindo referências circulares..."

# Parar containers
echo "⏹️  Parando containers..."
docker-compose down

# Limpar completamente
echo "🧹 Limpeza completa..."
rm -rf dist/
rm -rf node_modules/.cache/
docker rmi rural-producers-api_api 2>/dev/null || true
docker volume rm rural-producers-api_postgres_data 2>/dev/null || true
docker system prune -f

# Verificar se o arquivo .env existe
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
    echo "✅ Arquivo .env criado!"
fi

# Rebuild completo
echo "🔨 Rebuild completo..."
docker-compose up --build -d

# Aguardar mais tempo
echo "⏳ Aguardando inicialização (120s)..."
sleep 120

# Verificar logs específicos
echo "📋 Verificando erros de entidade..."
if docker-compose logs api | grep -q "Entity metadata.*was not found"; then
    echo "❌ Ainda há problemas com entidades"
    docker-compose logs api | grep -A 3 -B 3 "Entity metadata"
else
    echo "✅ Problemas de entidades resolvidos"
fi

# Testar API
echo "🧪 Teste final da API..."
for i in {1..10}; do
    if curl -s http://localhost:3000/api/dashboard > /dev/null 2>&1; then
        echo "✅ API funcionando!"
        echo "🌐 Dashboard: http://localhost:3000/api/dashboard"
        echo "📚 Swagger: http://localhost:3000/api/docs"
        exit 0
    fi
    echo "⏳ Tentativa $i/10 - aguardando..."
    sleep 15
done

echo "❌ API não respondeu após 10 tentativas"
echo "📋 Logs completos:"
docker-compose logs api | tail -30
