<p align="center">
  <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" />
</p>

<h1 align="center">Sistema de Gerenciamento de Produtores Rurais</h1>

<p align="center">
  API REST para gerenciamento de produtores rurais, fazendas, culturas e safras desenvolvida com NestJS
</p>

<p align="center">
  <a href="#-sobre-o-projeto">Sobre</a> •
  <a href="#-tecnologias">Tecnologias</a> •
  <a href="#-pré-requisitos">Pré-requisitos</a> •
  <a href="#-instalação-e-execução">Instalação</a> •
  <a href="#-documentação-da-api">Documentação</a> •
  <a href="#-testes">Testes</a>
</p>

---

## 📋 Sobre o Projeto

Este projeto é uma API REST completa para gerenciamento de produtores rurais, permitindo o cadastro e controle de:

- **Produtores Rurais** (Pessoa Física e Jurídica)
- **Fazendas** com informações de localização e áreas
- **Culturas** agrícolas disponíveis
- **Safras** por ano
- **Plantios** (associação entre cultura, fazenda e safra)
- **Dashboard** com estatísticas e relatórios

### Funcionalidades Principais

✅ CRUD completo para todas as entidades  
✅ Validações de CPF/CNPJ  
✅ Validações de área (agricultável + vegetação ≤ área total)  
✅ Dashboard com estatísticas por estado e cultura  
✅ Documentação Swagger interativa  
✅ Seeds automáticos com dados de exemplo  
✅ Containerização com Docker  

---

## 🚀 Tecnologias

- **[NestJS](https://nestjs.com/)** - Framework Node.js progressivo
- **[TypeScript](https://www.typescriptlang.org/)** - Linguagem de programação
- **[PostgreSQL](https://www.postgresql.org/)** - Banco de dados relacional
- **[TypeORM](https://typeorm.io/)** - ORM para TypeScript
- **[Docker](https://www.docker.com/)** - Containerização
- **[Swagger](https://swagger.io/)** - Documentação da API
- **[Jest](https://jestjs.io/)** - Framework de testes

---

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado em sua máquina:

- **[Node.js](https://nodejs.org/)** (versão 18 ou superior)
- **[Docker](https://www.docker.com/get-started)** e **[Docker Compose](https://docs.docker.com/compose/)**
- **[Git](https://git-scm.com/)**

---

## 🔧 Instalação e Execução

### Método 1: Usando Docker (Recomendado)

#### 1. Clone o repositório
\`\`\`bash
git clone https://github.com/seu-usuario/rural-producers-api.git
cd rural-producers-api
\`\`\`

#### 2. Configure as variáveis de ambiente
Crie um arquivo \`.env\` na raiz do projeto:

\`\`\`env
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
\`\`\`

#### 3. Execute o projeto com Docker
\`\`\`bash
# Construir e iniciar os contêineres
docker-compose up --build -d

# Popular o banco de dados
docker exec -it rural_producers_api npm run seed

# Verificar se os contêineres estão rodando
docker-compose ps

# Acompanhar os logs
docker-compose logs -f api
\`\`\`

#### 4. Aguarde a inicialização completa
O processo inclui:
1. ⏳ Inicialização do PostgreSQL
2. 🔨 Build da aplicação NestJS
3. 🌱 Execução automática dos seeds
4. 🚀 Inicialização da API

#### 5. Acesse a aplicação
- **API**: http://localhost:3000
- **Swagger**: http://localhost:3000/api/docs
- **PostgreSQL**: localhost:5432

### Método 2: Execução Local

#### 1. Clone e instale dependências
\`\`\`bash
git clone https://github.com/seu-usuario/rural-producers-api.git
cd rural-producers-api
npm install
\`\`\`

#### 2. Configure o banco PostgreSQL
\`\`\`bash
# Usando Docker apenas para o banco
docker run --name postgres-rural \\
  -e POSTGRES_USER=postgres \\
  -e POSTGRES_PASSWORD=postgres \\
  -e POSTGRES_DB=rural_db \\
  -p 5432:5432 \\
  -d postgres:14
\`\`\`

#### 3. Configure as variáveis de ambiente
\`\`\`env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=rural_db
\`\`\`

#### 4. Execute a aplicação
\`\`\`bash
# Build da aplicação
npm run build

# Executar seeds
npm run seed

# Iniciar em modo desenvolvimento
npm run start:dev

# OU iniciar em modo produção
npm run start:prod
\`\`\`

---

## 📚 Documentação da API

### Swagger UI
Acesse a documentação interativa em: **http://localhost:3000/api/docs**

A documentação inclui:
- 📖 **Descrição completa** de todos os endpoints
- 🔧 **Exemplos de requisição** para cada operação
- 📊 **Esquemas de resposta** detalhados
- ✅ **Validações** implementadas
- 🧪 **Interface de teste** integrada

### Endpoints Principais

#### Produtores
- \`GET /api/producers\` - Listar produtores
- \`POST /api/producers\` - Criar produtor
- \`GET /api/producers/:id\` - Buscar produtor
- \`PUT /api/producers/:id\` - Atualizar produtor
- \`DELETE /api/producers/:id\` - Remover produtor

#### Fazendas
- \`GET /api/farms\` - Listar fazendas
- \`POST /api/farms\` - Criar fazenda
- \`GET /api/farms/:id\` - Buscar fazenda
- \`PUT /api/farms/:id\` - Atualizar fazenda
- \`DELETE /api/farms/:id\` - Remover fazenda

#### Culturas
- \`GET /api/crops\` - Listar culturas
- \`POST /api/crops\` - Criar cultura
- \`GET /api/crops/harvests\` - Listar safras
- \`POST /api/crops/harvests\` - Criar safra
- \`GET /api/crops/crop-harvests\` - Listar plantios
- \`POST /api/crops/crop-harvests\` - Criar plantio

#### Dashboard
- \`GET /api/dashboard\` - Estatísticas gerais

---

## 🌱 Seeds (Dados de Exemplo)

O projeto inclui seeds automáticos que criam dados de exemplo para facilitar o desenvolvimento e testes.

### Dados Criados Automaticamente

- **15 Culturas**: Soja, Milho, Café, Cana-de-açúcar, Algodão, Arroz, Feijão, Trigo, Sorgo, Girassol, Amendoim, Mandioca, Banana, Laranja, Uva
- **5 Safras**: 2020, 2021, 2022, 2023, 2024
- **10 Produtores**: Mix de pessoas físicas (CPF) e jurídicas (CNPJ)
- **12 Fazendas**: Distribuídas em 8 estados brasileiros
- **30+ Plantios**: Associações realistas entre culturas, fazendas e safras

### Executar Seeds Manualmente

\`\`\`bash
# Com Docker
docker exec -it rural_producers_api npm run seed

# Localmente
npm run seed
\`\`\`

### Dados de Exemplo por Estado

| Estado | Fazendas | Área Total (ha) |
|--------|----------|-----------------|
| SP     | 2        | 585.5          |
| MG     | 1        | 180.5          |
| MS     | 2        | 2,700.0        |
| GO     | 2        | 1,800.0        |
| MT     | 1        | 2,000.0        |
| PR     | 2        | 450.0          |
| BA     | 1        | 1,500.0        |
| TO     | 1        | 600.0          |

---

## 🧪 Testes

### Executar Testes

\`\`\`bash
# Testes unitários
npm run test

# Testes em modo watch
npm run test:watch

# Testes end-to-end
npm run test:e2e

# Cobertura de testes
npm run test:cov
\`\`\`

### Testar API Manualmente

\`\`\`bash
# Verificar se a API está funcionando
curl http://localhost:3000/api/dashboard

# Listar produtores
curl http://localhost:3000/api/producers

# Listar culturas
curl http://localhost:3000/api/crops
\`\`\`

---

## 🐳 Comandos Docker Úteis

### Gerenciamento de Contêineres

\`\`\`bash
# Iniciar contêineres
docker-compose up -d

# Parar contêineres
docker-compose down

# Reconstruir e iniciar
docker-compose up --build -d

# Reset completo (remove volumes)
docker-compose down -v

# Ver logs
docker-compose logs -f api
docker-compose logs postgres

# Listar contêineres
docker-compose ps
\`\`\`

### Acesso ao Banco de Dados

\`\`\`bash
# Conectar ao PostgreSQL
docker exec -it rural_producers_db psql -U postgres -d rural_db

# Comandos SQL úteis
\\dt                    # Listar tabelas
\\d producers          # Descrever tabela
SELECT COUNT(*) FROM producers;
SELECT COUNT(*) FROM farms;
SELECT COUNT(*) FROM crops;
\`\`\`

---

## 🔧 Troubleshooting

### Problemas Comuns

#### 1. Erro de conexão com banco
\`\`\`bash
# Verificar se o PostgreSQL está rodando
docker-compose logs postgres

# Reiniciar apenas o banco
docker-compose restart postgres
\`\`\`

#### 2. Seeds não executaram
\`\`\`bash
# Executar seeds manualmente
docker exec -it rural_producers_api npm run seed

# Verificar dados criados
curl http://localhost:3000/api/dashboard
\`\`\`

#### 3. Porta já em uso
\`\`\`bash
# Verificar processos na porta 3000
lsof -i :3000

# Ou alterar a porta no docker-compose.yml
ports:
  - "3001:3000"  # Usar porta 3001 externamente
\`\`\`

#### 4. Problemas de permissão (Linux/Mac)
\`\`\`bash
# Dar permissões para o diretório
sudo chown -R $USER:$USER .

# Ou executar Docker com sudo
sudo docker-compose up --build -d
\`\`\`

---

## 📁 Estrutura do Projeto

\`\`\`
rural-producers-api/
├── src/
│   ├── config/                 # Configurações da aplicação
│   ├── database/
│   │   └── seeds/             # Scripts de seeds
│   ├── modules/
│   │   ├── producers/         # Módulo de produtores
│   │   ├── farms/            # Módulo de fazendas
│   │   ├── crops/            # Módulo de culturas
│   │   └── dashboard/        # Módulo de dashboard
│   ├── app.module.ts         # Módulo principal
│   └── main.ts               # Ponto de entrada
├── docker-compose.yml        # Configuração Docker
├── Dockerfile               # Imagem Docker da API
├── package.json            # Dependências e scripts
├── .env                   # Variáveis de ambiente
└── README.md             # Este arquivo
\`\`\`

---

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (\`git checkout -b feature/AmazingFeature\`)
3. Commit suas mudanças (\`git commit -m 'Add some AmazingFeature'\`)
4. Push para a branch (\`git push origin feature/AmazingFeature\`)
5. Abra um Pull Request

---

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 📞 Suporte

Se você encontrar algum problema ou tiver dúvidas:

1. Verifique a seção [Troubleshooting](#-troubleshooting)
2. Consulte a [documentação do NestJS](https://docs.nestjs.com)
3. Abra uma [issue](https://github.com/seu-usuario/rural-producers-api/issues)

---

<p align="center">
  Desenvolvido com ❤️ usando <a href="https://nestjs.com/">NestJS</a>
</p>
