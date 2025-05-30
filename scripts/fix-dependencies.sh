#!/bin/bash

echo "🔧 Corrigindo dependências do NestJS..."

# Parar containers
echo "⏹️  Parando containers..."
docker-compose down

# Limpar build
echo "🗑️  Limpando build..."
rm -rf dist/

# Remover imagem para forçar rebuild
echo "🗑️  Removendo imagem..."
docker rmi rural-producers-api_api 2>/dev/null || true

# Rebuild e iniciar
echo "🔨 Reconstruindo com dependências corrigidas..."
docker-compose up --build -d

# Aguardar
echo "⏳ Aguardando inicialização (60s)..."
sleep 60

# Status
echo "📊 Status:"
docker-compose ps

# Testar
echo "🧪 Testando API..."
if curl -s http://localhost:3000/api/dashboard > /dev/null 2>&1; then
    echo "✅ API funcionando!"
    echo "🌐 Acesse: http://localhost:3000/api/docs"
else
    echo "⚠️  Verificando logs..."
    docker-compose logs api | tail -15
fi
