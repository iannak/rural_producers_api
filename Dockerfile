# Use imagem base oficial
FROM node:18-slim

# Defina diretório de trabalho
WORKDIR /app

# Copie apenas os arquivos de dependência primeiro (melhora cache)
COPY package*.json ./

# Instale dependências
RUN npm install

# Copie o restante do código
COPY . .

# Compile o projeto
RUN npm run build

# Exponha a porta da aplicação
EXPOSE 3001

# Comando de start com seed antes
CMD npm run seed && npm run start:prod
