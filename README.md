
<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

<p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
<p align="center">
  <a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
  <a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
  <a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
  <a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
  <a href="https://coveralls.io/github/nestjs/nest?branch=master" target="_blank"><img src="https://coveralls.io/repos/github/nestjs/nest/badge.svg?branch=master#9" alt="Coverage" /></a>
  <a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
  <a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
  <a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
  <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>

## Descrição

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Setup do Projeto

```bash
$ npm install
```

## Compilar e rodar o projeto

```bash
# modo desenvolvimento
$ npm run start

# modo watch
$ npm run start:dev

# modo produção
$ npm run start:prod
```

## Rodar testes

```bash
# testes unitários
$ npm run test

# testes end-to-end
$ npm run test:e2e

# cobertura dos testes
$ npm run test:cov
```

## Como rodar com Docker

### Pré-requisitos

- Docker instalado na máquina
- Docker Compose

### Comandos

```bash
# Subir os containers
docker-compose up --build
```

O backend NestJS estará disponível em: [http://localhost:3001](http://localhost:3001)  
O banco de dados PostgreSQL estará na porta `5432`.

### Variáveis de ambiente utilizadas

As seguintes variáveis são usadas na aplicação:

```
POSTGRES_USER=postgres
POSTGRES_PASSWORD=
POSTGRES_DB=rural_db

DATABASE_HOST=db
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=
DATABASE_NAME=rural_db
DATABASE_URL=postgres://postgres:password@db:5432/rural_db
```

## Deploy

Quando estiver pronto para o deploy, veja a [documentação oficial de deploy](https://docs.nestjs.com/deployment).

## Recursos

- [Documentação oficial NestJS](https://docs.nestjs.com)
- [Canal no Discord](https://discord.gg/G7Qnnhy)
- [Cursos oficiais](https://courses.nestjs.com)
- [Deploy com NestJS Mau](https://mau.nestjs.com)
- [Devtools NestJS](https://devtools.nestjs.com)
- [Suporte empresarial](https://enterprise.nestjs.com)
- [Jobs NestJS](https://jobs.nestjs.com)

## Suporte

Nest é um projeto open source licenciado sob MIT. Contribua com apoio financeiro via [Open Collective](https://docs.nestjs.com/support).

## Contato

- Autor - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Site - [nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## Licença

Nest é licenciado sob [MIT](https://github.com/nestjs/nest/blob/master/LICENSE).
