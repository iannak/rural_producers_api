#!/bin/bash

echo "🧪 Testando API Rural Producers..."

# Aguardar API estar pronta
echo "⏳ Aguardando API estar disponível..."
timeout=60
counter=0

while [ $counter -lt $timeout ]; do
    if curl -s http://localhost:3000/api/dashboard > /dev/null 2>&1; then
        echo "✅ API está respondendo!"
        break
    fi
    echo "⏳ Aguardando... ($counter/$timeout)"
    sleep 2
    counter=$((counter + 2))
done

if [ $counter -ge $timeout ]; then
    echo "❌ Timeout: API não respondeu em $timeout segundos"
    exit 1
fi

# Testar endpoints principais
echo ""
echo "🔍 Testando endpoints..."

# Dashboard
echo -n "📊 Dashboard: "
if curl -s http://localhost:3000/api/dashboard | jq . > /dev/null 2>&1; then
    echo "✅ OK"
else
    echo "❌ ERRO"
fi

# Produtores
echo -n "👨‍🌾 Produtores: "
if curl -s http://localhost:3000/api/producers | jq . > /dev/null 2>&1; then
    echo "✅ OK"
else
    echo "❌ ERRO"
fi

# Fazendas
echo -n "🏡 Fazendas: "
if curl -s http://localhost:3000/api/farms | jq . > /dev/null 2>&1; then
    echo "✅ OK"
else
    echo "❌ ERRO"
fi

# Culturas
echo -n "🌾 Culturas: "
if curl -s http://localhost:3000/api/crops | jq . > /dev/null 2>&1; then
    echo "✅ OK"
else
    echo "❌ ERRO"
fi

# Swagger
echo -n "📚 Swagger: "
if curl -s http://localhost:3000/api/docs | grep -q "swagger"; then
    echo "✅ OK"
else
    echo "❌ ERRO"
fi

echo ""
echo "🎉 Testes concluídos!"
echo "🌐 Acesse: http://localhost:3000/api/docs"
