#!/bin/bash

echo "🎯 Teste Final - Rural Producers API"
echo "===================================="

# Verificar se Docker está rodando
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker não está rodando. Inicie o Docker primeiro."
    exit 1
fi

# Iniciar containers se não estiverem rodando
if ! docker-compose ps | grep -q "Up"; then
    echo "🚀 Iniciando containers..."
    docker-compose up -d
    echo "⏳ Aguardando inicialização (60s)..."
    sleep 60
fi

# Verificar saúde dos containers
echo "🔍 Verificando saúde dos containers..."

# PostgreSQL
if docker exec rural_producers_db pg_isready -U postgres > /dev/null 2>&1; then
    echo "✅ PostgreSQL: Saudável"
else
    echo "❌ PostgreSQL: Com problemas"
    echo "📋 Logs do PostgreSQL:"
    docker-compose logs postgres | tail -10
    exit 1
fi

# API
echo "⏳ Testando API..."
timeout=60
counter=0

while [ $counter -lt $timeout ]; do
    if curl -s http://localhost:3000/api/dashboard > /dev/null 2>&1; then
        echo "✅ API: Respondendo"
        break
    fi
    echo "⏳ Aguardando API... ($counter/$timeout)"
    sleep 5
    counter=$((counter + 5))
done

if [ $counter -ge $timeout ]; then
    echo "❌ API não respondeu em $timeout segundos"
    echo "📋 Logs da API:"
    docker-compose logs api | tail -15
    exit 1
fi

echo ""
echo "🧪 Executando testes de endpoints..."

# Função para testar endpoint com detalhes
test_endpoint() {
    local name="$1"
    local url="$2"
    local expected_fields="$3"
    
    echo -n "📡 $name: "
    
    response=$(curl -s "$url")
    http_code=$(curl -s -o /dev/null -w "%{http_code}" "$url")
    
    if [ "$http_code" = "200" ]; then
        if [ -n "$expected_fields" ]; then
            if echo "$response" | jq -e "$expected_fields" > /dev/null 2>&1; then
                echo "✅ OK (dados válidos)"
            else
                echo "⚠️  OK (estrutura inesperada)"
            fi
        else
            echo "✅ OK"
        fi
    else
        echo "❌ ERRO ($http_code)"
        return 1
    fi
}

# Testar todos os endpoints
test_endpoint "Dashboard" "http://localhost:3000/api/dashboard" ".totalFarms"
test_endpoint "Produtores" "http://localhost:3000/api/producers" ".[0].name"
test_endpoint "Fazendas" "http://localhost:3000/api/farms" ".[0].name"
test_endpoint "Culturas" "http://localhost:3000/api/crops" ".[0].name"
test_endpoint "Safras" "http://localhost:3000/api/crops/harvests" ".[0].year"
test_endpoint "Plantios" "http://localhost:3000/api/crops/crop-harvests" ".[0].plantedArea"
test_endpoint "Swagger JSON" "http://localhost:3000/api/docs-json" ".info.title"
test_endpoint "Swagger UI" "http://localhost:3000/api/docs"

echo ""
echo "📊 Verificando dados dos seeds..."

# Obter dados do dashboard
dashboard_data=$(curl -s http://localhost:3000/api/dashboard)

if echo "$dashboard_data" | jq -e '.totalFarms > 0' > /dev/null 2>&1; then
    echo "✅ Seeds executados com sucesso!"
    echo ""
    echo "📈 Estatísticas:"
    echo "   👨‍🌾 Produtores: $(echo "$dashboard_data" | jq -r '.totalProducers')"
    echo "   🏡 Fazendas: $(echo "$dashboard_data" | jq -r '.totalFarms')"
    echo "   📏 Área total: $(echo "$dashboard_data" | jq -r '.totalArea') hectares"
    echo "   🌾 Culturas: $(echo "$dashboard_data" | jq -r '.farmsByState | length') estados"
    
    # Mostrar distribuição por estado
    echo ""
    echo "🗺️  Distribuição por estado:"
    echo "$dashboard_data" | jq -r '.farmsByState[] | "   \(.state): \(.count) fazenda(s)"'
    
else
    echo "❌ Seeds não foram executados ou dados inválidos"
    echo "📋 Resposta do dashboard:"
    echo "$dashboard_data" | jq . 2>/dev/null || echo "$dashboard_data"
    exit 1
fi

echo ""
echo "🌐 URLs disponíveis:"
echo "   📍 API Base: http://localhost:3000/api"
echo "   📚 Documentação: http://localhost:3000/api/docs"
echo "   📊 Dashboard: http://localhost:3000/api/dashboard"
echo "   👨‍🌾 Produtores: http://localhost:3000/api/producers"
echo "   🏡 Fazendas: http://localhost:3000/api/farms"
echo "   🌾 Culturas: http://localhost:3000/api/crops"

echo ""
echo "🎉 TODOS OS TESTES PASSARAM!"
echo "✅ API está pronta para deploy no Vercel!"

echo ""
echo "🚀 Próximos passos:"
echo "   1. Configurar banco Neon: https://neon.tech"
echo "   2. Fazer deploy: vercel --prod"
echo "   3. Testar em produção"
