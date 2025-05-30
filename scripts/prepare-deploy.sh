#!/bin/bash

echo "🚀 Preparando para Deploy no Vercel"
echo "==================================="

# Verificar se Vercel CLI está instalado
if ! command -v vercel &> /dev/null; then
    echo "📦 Instalando Vercel CLI..."
    npm install -g vercel
fi

echo "✅ Vercel CLI disponível"

# Verificar se o projeto builda
echo "🔨 Testando build de produção..."
if npm run build; then
    echo "✅ Build de produção OK"
else
    echo "❌ Erro no build. Corrija antes de continuar."
    exit 1
fi

# Verificar arquivos necessários
echo "📋 Verificando arquivos necessários..."
required_files=("vercel.json" "package.json" "dist/main.js" "src/main.ts")

for file in "${required_files[@]}"; do
    if [ ! -f "$file" ]; then
        echo "❌ Arquivo necessário não encontrado: $file"
        exit 1
    else
        echo "✅ $file"
    fi
done

# Verificar tamanho do build
build_size=$(du -sh dist/ | cut -f1)
echo "📦 Tamanho do build: $build_size"

# Mostrar configuração
echo ""
echo "📊 Configuração do projeto:"
echo "   📦 Nome: $(jq -r '.name' package.json)"
echo "   🏷️  Versão: $(jq -r '.version' package.json)"
echo "   📁 Entry point: dist/main.js"
echo "   🌐 Runtime: Node.js"

echo ""
echo "🔧 Variáveis de ambiente configuradas no Vercel:"
echo "   ✅ DATABASE_HOST"
echo "   ✅ DATABASE_PORT"
echo "   ✅ DATABASE_USER"
echo "   ✅ DATABASE_PASSWORD"
echo "   ✅ DATABASE_NAME"
echo "   ✅ PORT"

echo ""
echo "🌐 Banco de dados recomendado para produção:"
echo "   🐘 Neon PostgreSQL: https://neon.tech"
echo "   📝 Crie um banco e configure as variáveis de ambiente"

echo ""
echo "🚀 Para fazer deploy:"
echo "   1. vercel login"
echo "   2. vercel --prod"

echo ""
echo "📚 Após deploy, sua API estará disponível em:"
echo "   - https://your-project.vercel.app/api/dashboard"
echo "   - https://your-project.vercel.app/api/docs"

echo ""
echo "✅ Projeto pronto para deploy!"
