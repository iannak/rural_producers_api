# 🚀 Guia de Deploy - Rural Producers API

## 📋 Pré-requisitos

- ✅ Conta no [Vercel](https://vercel.com)
- ✅ Conta no [Neon](https://neon.tech) (banco PostgreSQL)
- ✅ Vercel CLI instalado: `npm install -g vercel`

## 🗄️ 1. Configurar Banco de Dados (Neon)

### Criar projeto no Neon:
1. Acesse [neon.tech](https://neon.tech)
2. Clique em "Sign Up" e crie sua conta
3. Crie um novo projeto: "Rural Producers DB"
4. Escolha região: "US East (Ohio)" ou mais próxima
5. Copie a connection string fornecida

### Configurar variáveis no Vercel:
A connection string do Neon tem este formato:
\`\`\`
postgresql://username:password@host:port/database?sslmode=require
\`\`\`

Extraia os valores e configure no Vercel:
- `DATABASE_HOST`: ep-xxx-xxx.us-east-1.aws.neon.tech
- `DATABASE_PORT`: 5432
- `DATABASE_USER`: username
- `DATABASE_PASSWORD`: password
- `DATABASE_NAME`: neondb
- `PORT`: 3000

## 🚀 2. Deploy no Vercel

### Fazer login:
\`\`\`bash
vercel login
\`\`\`

### Deploy:
\`\`\`bash
# Build local
npm run build

# Deploy para produção
vercel --prod
\`\`\`

### Configurar domínio (opcional):
\`\`\`bash
vercel domains add your-api-domain.com
\`\`\`

## 🌱 3. Executar Seeds em Produção

Após o deploy, execute os seeds uma única vez:

### Opção 1: Via Vercel CLI
\`\`\`bash
vercel env pull .env.production
NODE_ENV=production npm run seed
\`\`\`

### Opção 2: Via endpoint (recomendado)
Crie um endpoint temporário para executar seeds:

\`\`\`typescript
// src/database/seeds/seeds.controller.ts
@Controller('seeds')
export class SeedsController {
  constructor(private readonly seedService: SeedService) {}

  @Post('run')
  async runSeeds(@Query('secret') secret: string) {
    if (secret !== process.env.SEED_SECRET) {
      throw new UnauthorizedException('Invalid secret');
    }
    
    await this.seedService.runAllSeeds();
    return { message: 'Seeds executed successfully' };
  }
}
\`\`\`

Adicione `SEED_SECRET=your-secret-key` nas variáveis de ambiente e acesse:
\`\`\`
POST https://your-api.vercel.app/api/seeds/run?secret=your-secret-key
\`\`\`

## 🧪 4. Testar em Produção

### Endpoints principais:
- **Dashboard**: `https://your-api.vercel.app/api/dashboard`
- **Swagger**: `https://your-api.vercel.app/api/docs`
- **Produtores**: `https://your-api.vercel.app/api/producers`

### Teste rápido:
\`\`\`bash
curl https://your-api.vercel.app/api/dashboard
\`\`\`

## 🔧 5. Troubleshooting

### Erro de conexão com banco:
- Verifique se todas as variáveis de ambiente estão corretas
- Confirme que o banco Neon está ativo
- Teste a connection string localmente

### Timeout na função:
- Aumente `maxDuration` no `vercel.json`
- Otimize queries do banco
- Use paginação para grandes datasets

### Erro de build:
- Execute `npm run build` localmente
- Verifique se todas as dependências estão no `package.json`
- Confirme que não há erros de TypeScript

## 📊 6. Monitoramento

### Logs do Vercel:
\`\`\`bash
vercel logs your-project-url
\`\`\`

### Métricas:
- Acesse o dashboard do Vercel
- Monitore uso de função e bandwidth
- Configure alertas para erros

## 🔄 7. CI/CD (Opcional)

### GitHub Actions:
\`\`\`yaml
# .github/workflows/deploy.yml
name: Deploy to Vercel
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
\`\`\`

## 🎯 Checklist Final

- [ ] Banco Neon configurado
- [ ] Variáveis de ambiente no Vercel
- [ ] Deploy realizado com sucesso
- [ ] Seeds executados
- [ ] Endpoints testados
- [ ] Swagger funcionando
- [ ] Domínio configurado (opcional)
- [ ] Monitoramento ativo

## 📞 Suporte

Em caso de problemas:
1. Verifique os logs: `vercel logs`
2. Teste localmente primeiro
3. Consulte documentação do Vercel
4. Abra issue no repositório
