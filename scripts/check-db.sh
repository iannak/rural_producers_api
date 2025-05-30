#!/bin/bash

echo "🔍 Verificando status do banco de dados..."

# Verificar se o container está rodando
if ! docker ps | grep -q rural_producers_db; then
    echo "❌ Container do PostgreSQL não está rodando"
    exit 1
fi

# Verificar se o PostgreSQL está aceitando conexões
if docker exec rural_producers_db pg_isready -U postgres; then
    echo "✅ PostgreSQL está pronto para conexões"
else
    echo "❌ PostgreSQL não está respondendo"
    exit 1
fi

# Verificar se o banco rural_db existe
if docker exec rural_producers_db psql -U postgres -lqt | cut -d \| -f 1 | grep -qw rural_db; then
    echo "✅ Banco de dados 'rural_db' existe"
else
    echo "❌ Banco de dados 'rural_db' não encontrado"
    exit 1
fi

echo "🎉 Banco de dados está funcionando corretamente!"
